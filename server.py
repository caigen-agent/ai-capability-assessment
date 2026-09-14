#!/usr/bin/env python3
"""Local server and SQLite storage for the AI capability assessment."""

from __future__ import annotations

import argparse
import hashlib
import hmac
import json
import os
import secrets
import sqlite3
import time
from datetime import datetime
from http.cookies import SimpleCookie
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from typing import Any
from urllib.parse import urlparse


BASE_DIR = Path(__file__).resolve().parent
DEFAULT_DB_PATH = BASE_DIR / "data" / "assessment.db"
DIMENSION_KEYS = ("clarity", "application", "execution", "system")
LEVEL_NAMES = (
    "旁观者", "尝鲜者", "对话者", "驯化师", "跨界者", "织网者",
    "召唤师", "铸造师", "造物主", "觉醒者", "一人军团",
)
MAX_BODY_BYTES = 256 * 1024
ADMIN_COOKIE_NAME = "ai_assessment_admin"
ADMIN_PASSWORD = os.environ.get("AI_ASSESSMENT_ADMIN_PASSWORD", "")
ADMIN_SESSION_SECRET = os.environ.get("AI_ASSESSMENT_SESSION_SECRET", secrets.token_hex(32))
ADMIN_SESSION_SECONDS = 8 * 60 * 60
PUBLIC_FILES = {
    "/", "/index.html", "/styles.css", "/assessment.js", "/app.js",
    "/admin-login.html", "/admin-login.css", "/admin-login.js",
    "/admin.css", "/admin.js",
}


class ValidationError(ValueError):
    pass


def get_level_index(score: float) -> int:
    if score < 0.5:
        return 0
    if score < 1.5:
        return 1
    if score < 2.5:
        return 2
    if score < 3.5:
        return 3
    if score < 4.5:
        return 4
    if score < 5.5:
        return 5
    if score < 6.5:
        return 6
    if score < 7.5:
        return 7
    if score < 8.5:
        return 8
    if score < 9.3:
        return 9
    return 10


def create_admin_session(now: int | None = None) -> str:
    expires_at = int(now if now is not None else time.time()) + ADMIN_SESSION_SECONDS
    payload = str(expires_at)
    signature = hmac.new(
        ADMIN_SESSION_SECRET.encode("utf-8"), payload.encode("ascii"), hashlib.sha256
    ).hexdigest()
    return f"{payload}.{signature}"


def is_valid_admin_session(token: str, now: int | None = None) -> bool:
    try:
        expires_text, supplied_signature = token.split(".", 1)
        expires_at = int(expires_text)
    except (AttributeError, TypeError, ValueError):
        return False
    if expires_at < int(now if now is not None else time.time()):
        return False
    expected_signature = hmac.new(
        ADMIN_SESSION_SECRET.encode("utf-8"), expires_text.encode("ascii"), hashlib.sha256
    ).hexdigest()
    return hmac.compare_digest(supplied_signature, expected_signature)


def _number(value: Any, field: str, minimum: float, maximum: float) -> float:
    if isinstance(value, bool) or not isinstance(value, (int, float)):
        raise ValidationError(f"{field} 必须是数字")
    number = float(value)
    if number < minimum or number > maximum:
        raise ValidationError(f"{field} 超出允许范围")
    return round(number, 1)


def validate_result(payload: Any) -> dict[str, Any]:
    if not isinstance(payload, dict):
        raise ValidationError("请求内容格式错误")

    submission_id = str(payload.get("submissionId", "")).strip()
    if not 8 <= len(submission_id) <= 80 or not all(char.isalnum() or char in "-_" for char in submission_id):
        raise ValidationError("提交编号格式错误")

    name = str(payload.get("name", "")).strip()
    if not 1 <= len(name) <= 50:
        raise ValidationError("姓名长度应为 1–50 个字符")

    score = _number(payload.get("score"), "score", 0, 10)
    level_index = payload.get("levelIndex")
    if isinstance(level_index, bool) or not isinstance(level_index, int) or not 0 <= level_index <= 10:
        raise ValidationError("等级编号格式错误")
    if level_index != get_level_index(score):
        raise ValidationError("等级与综合分不一致")
    level_name = str(payload.get("levelName", "")).strip()
    if level_name != LEVEL_NAMES[level_index]:
        raise ValidationError("等级名称与等级编号不一致")

    dimensions = payload.get("dimensions")
    if not isinstance(dimensions, dict) or set(dimensions) != set(DIMENSION_KEYS):
        raise ValidationError("四维成绩格式错误")
    cleaned_dimensions = {
        key: _number(dimensions[key], f"dimensions.{key}", 0, 10)
        for key in DIMENSION_KEYS
    }

    answers = payload.get("answers")
    if not isinstance(answers, list) or len(answers) != 24:
        raise ValidationError("需要提交完整的 24 道答案")
    if any(isinstance(value, bool) or not isinstance(value, int) or value < 0 or value > 4 for value in answers):
        raise ValidationError("答案分值格式错误")

    return {
        "submission_id": submission_id,
        "name": name,
        "score": score,
        "level_index": level_index,
        "level_name": level_name,
        "dimensions": cleaned_dimensions,
        "answers": answers,
    }


def init_database(db_path: Path) -> None:
    db_path.parent.mkdir(parents=True, exist_ok=True)
    with sqlite3.connect(db_path) as connection:
        connection.execute("PRAGMA journal_mode=WAL")
        connection.execute(
            """
            CREATE TABLE IF NOT EXISTS results (
                submission_id TEXT PRIMARY KEY,
                name TEXT NOT NULL,
                created_at TEXT NOT NULL,
                score REAL NOT NULL,
                level_index INTEGER NOT NULL,
                level_name TEXT NOT NULL,
                clarity REAL NOT NULL,
                application REAL NOT NULL,
                execution REAL NOT NULL,
                system REAL NOT NULL,
                answers_json TEXT NOT NULL
            )
            """
        )
        existing = connection.execute("SELECT submission_id, score FROM results").fetchall()
        for submission_id, score in existing:
            level_index = get_level_index(float(score))
            connection.execute(
                "UPDATE results SET level_index = ?, level_name = ? WHERE submission_id = ?",
                (level_index, LEVEL_NAMES[level_index], submission_id),
            )


def save_result(db_path: Path, result: dict[str, Any]) -> bool:
    created_at = datetime.now().astimezone().isoformat(timespec="seconds")
    dimensions = result["dimensions"]
    with sqlite3.connect(db_path) as connection:
        cursor = connection.execute(
            """
            INSERT OR IGNORE INTO results (
                submission_id, name, created_at, score, level_index, level_name,
                clarity, application, execution, system, answers_json
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                result["submission_id"], result["name"], created_at, result["score"],
                result["level_index"], result["level_name"], dimensions["clarity"],
                dimensions["application"], dimensions["execution"], dimensions["system"],
                json.dumps(result["answers"], ensure_ascii=False, separators=(",", ":")),
            ),
        )
        return cursor.rowcount == 1


def list_results(db_path: Path) -> dict[str, Any]:
    with sqlite3.connect(db_path) as connection:
        connection.row_factory = sqlite3.Row
        rows = connection.execute(
            """
            SELECT submission_id, name, created_at, score, level_index, level_name,
                   clarity, application, execution, system
            FROM results
            ORDER BY created_at DESC, rowid DESC
            LIMIT 5000
            """
        ).fetchall()

    records = [dict(row) for row in rows]
    total = len(records)
    average_score = round(sum(record["score"] for record in records) / total, 1) if total else None
    return {
        "records": records,
        "summary": {
            "total": total,
            "averageScore": average_score,
            "latestAt": records[0]["created_at"] if records else None,
        },
    }


class AssessmentHandler(SimpleHTTPRequestHandler):
    db_path: Path = DEFAULT_DB_PATH

    def end_headers(self) -> None:
        path = urlparse(self.path).path
        if path.startswith("/api/"):
            self.send_header("Cache-Control", "no-store")
        elif Path(path).suffix in {".html", ".js", ".css"} or path == "/":
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()

    def _send_json(
        self, status: HTTPStatus, payload: dict[str, Any], headers: dict[str, str] | None = None
    ) -> None:
        body = json.dumps(payload, ensure_ascii=False, separators=(",", ":")).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        for name, value in (headers or {}).items():
            self.send_header(name, value)
        self.end_headers()
        self.wfile.write(body)

    def _redirect(self, target: str) -> None:
        self.send_response(HTTPStatus.SEE_OTHER)
        self.send_header("Location", target)
        self.send_header("Cache-Control", "no-store")
        self.end_headers()

    def _is_admin_authenticated(self) -> bool:
        cookie = SimpleCookie()
        try:
            cookie.load(self.headers.get("Cookie", ""))
        except Exception:
            return False
        session = cookie.get(ADMIN_COOKIE_NAME)
        return bool(session and is_valid_admin_session(session.value))

    def _read_json_body(self) -> Any:
        try:
            content_length = int(self.headers.get("Content-Length", "0"))
        except ValueError as error:
            raise ValidationError("请求内容大小不正确") from error
        if content_length <= 0 or content_length > MAX_BODY_BYTES:
            raise ValidationError("请求内容大小不正确")
        try:
            return json.loads(self.rfile.read(content_length).decode("utf-8"))
        except (json.JSONDecodeError, UnicodeDecodeError) as error:
            raise ValidationError("请求内容格式错误") from error

    def do_GET(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        if path == "/api/health":
            self._send_json(HTTPStatus.OK, {"status": "ok"})
            return
        if path == "/api/admin/session":
            self._send_json(HTTPStatus.OK, {"authenticated": self._is_admin_authenticated()})
            return
        if path == "/api/results":
            if not self._is_admin_authenticated():
                self._send_json(HTTPStatus.UNAUTHORIZED, {"error": "请先登录管理后台"})
                return
            self._send_json(HTTPStatus.OK, list_results(self.db_path))
            return
        if path == "/admin.html":
            if not self._is_admin_authenticated():
                self._redirect("/admin-login.html")
                return
            super().do_GET()
            return
        if path == "/admin-login.html" and self._is_admin_authenticated():
            self._redirect("/admin.html")
            return
        if path not in PUBLIC_FILES:
            self.send_error(HTTPStatus.NOT_FOUND, "File not found")
            return
        super().do_GET()

    def do_POST(self) -> None:  # noqa: N802
        path = urlparse(self.path).path
        if path == "/api/admin/login":
            try:
                payload = self._read_json_body()
                password = payload.get("password", "") if isinstance(payload, dict) else ""
            except ValidationError as error:
                self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(error)})
                return
            if not isinstance(password, str) or not hmac.compare_digest(
                password.encode("utf-8"), ADMIN_PASSWORD.encode("utf-8")
            ):
                self._send_json(HTTPStatus.UNAUTHORIZED, {"error": "密码不正确"})
                return
            cookie = (
                f"{ADMIN_COOKIE_NAME}={create_admin_session()}; Path=/; HttpOnly; "
                f"SameSite=Strict; Max-Age={ADMIN_SESSION_SECONDS}"
            )
            if self.headers.get("X-Forwarded-Proto", "").lower() == "https":
                cookie += "; Secure"
            self._send_json(HTTPStatus.OK, {"authenticated": True}, {"Set-Cookie": cookie})
            return

        if path == "/api/admin/logout":
            cookie = f"{ADMIN_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0"
            if self.headers.get("X-Forwarded-Proto", "").lower() == "https":
                cookie += "; Secure"
            self._send_json(HTTPStatus.OK, {"authenticated": False}, {"Set-Cookie": cookie})
            return

        if path != "/api/results":
            self._send_json(HTTPStatus.NOT_FOUND, {"error": "接口不存在"})
            return

        try:
            payload = self._read_json_body()
            result = validate_result(payload)
            created = save_result(self.db_path, result)
        except ValidationError as error:
            self._send_json(HTTPStatus.BAD_REQUEST, {"error": str(error)})
            return
        except Exception as error:  # pragma: no cover - defensive server boundary
            self.log_error("Failed to save result: %s", error)
            self._send_json(HTTPStatus.INTERNAL_SERVER_ERROR, {"error": "记录保存失败"})
            return

        self._send_json(HTTPStatus.CREATED if created else HTTPStatus.OK, {
            "saved": True,
            "created": created,
            "submissionId": result["submission_id"],
        })


def main() -> None:
    parser = argparse.ArgumentParser(description="Run the local AI assessment server")
    parser.add_argument("--host", default=os.environ.get("AI_ASSESSMENT_HOST", "127.0.0.1"))
    parser.add_argument("--port", type=int, default=int(os.environ.get("AI_ASSESSMENT_PORT", "8765")))
    parser.add_argument("--db", type=Path, default=Path(os.environ.get("AI_ASSESSMENT_DB", DEFAULT_DB_PATH)))
    args = parser.parse_args()
    if not ADMIN_PASSWORD:
        parser.error("请通过 AI_ASSESSMENT_ADMIN_PASSWORD 环境变量设置管理密码")

    db_path = args.db.expanduser().resolve()
    init_database(db_path)
    AssessmentHandler.db_path = db_path
    handler = lambda *handler_args, **handler_kwargs: AssessmentHandler(  # noqa: E731
        *handler_args, directory=str(BASE_DIR), **handler_kwargs
    )
    server = ThreadingHTTPServer((args.host, args.port), handler)
    print(f"测评页：http://localhost:{args.port}/", flush=True)
    print(f"管理后台：http://localhost:{args.port}/admin.html", flush=True)
    print(f"数据文件：{db_path}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n服务已停止。", flush=True)
    finally:
        server.server_close()


if __name__ == "__main__":
    main()
