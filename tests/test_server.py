import sys
import tempfile
import unittest
from pathlib import Path


sys.path.insert(0, str(Path(__file__).resolve().parents[1]))

from server import (  # noqa: E402
    create_admin_session,
    get_level_index,
    init_database,
    is_valid_admin_session,
    list_results,
    save_result,
    validate_result,
)


def valid_payload():
    return {
        "submissionId": "test-result-0001",
        "name": "测试用户",
        "score": 10,
        "levelIndex": 10,
        "levelName": "一人军团",
        "dimensions": {
            "clarity": 10,
            "application": 10,
            "execution": 10,
            "system": 10,
        },
        "answers": [4] * 24,
    }


class ResultStorageTests(unittest.TestCase):
    def test_score_and_level_use_the_same_scale(self):
        self.assertEqual(get_level_index(7.6), 8)
        self.assertEqual(get_level_index(8.5), 9)

    def test_admin_session_is_signed_and_expires(self):
        token = create_admin_session(now=1_000)
        self.assertTrue(is_valid_admin_session(token, now=1_001))
        self.assertFalse(is_valid_admin_session(token, now=1_000 + 8 * 60 * 60 + 1))
        self.assertFalse(is_valid_admin_session(f"{token}tampered", now=1_001))

    def test_valid_result_is_saved_once_and_listed(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "assessment.db"
            init_database(db_path)
            result = validate_result(valid_payload())

            self.assertTrue(save_result(db_path, result))
            self.assertFalse(save_result(db_path, result))

            data = list_results(db_path)
            self.assertEqual(data["summary"]["total"], 1)
            self.assertEqual(data["summary"]["averageScore"], 10.0)
            self.assertEqual(data["records"][0]["name"], "测试用户")
            self.assertEqual(data["records"][0]["level_name"], "一人军团")

    def test_rejects_incomplete_answers(self):
        payload = valid_payload()
        payload["answers"] = [4] * 23
        with self.assertRaisesRegex(ValueError, "24"):
            validate_result(payload)

    def test_rejects_level_name_mismatch(self):
        payload = valid_payload()
        payload["levelName"] = "觉醒者"
        with self.assertRaisesRegex(ValueError, "不一致"):
            validate_result(payload)

    def test_rejects_level_that_does_not_match_score(self):
        payload = valid_payload()
        payload["score"] = 8.5
        payload["levelIndex"] = 5
        payload["levelName"] = "织网者"
        with self.assertRaisesRegex(ValueError, "综合分"):
            validate_result(payload)

    def test_existing_records_are_normalized_to_score_level(self):
        with tempfile.TemporaryDirectory() as temp_dir:
            db_path = Path(temp_dir) / "assessment.db"
            init_database(db_path)
            old_result = validate_result(valid_payload())
            old_result.update(score=8.5, level_index=5, level_name="织网者")
            save_result(db_path, old_result)

            init_database(db_path)
            record = list_results(db_path)["records"][0]
            self.assertEqual(record["level_index"], 9)
            self.assertEqual(record["level_name"], "觉醒者")


if __name__ == "__main__":
    unittest.main()
