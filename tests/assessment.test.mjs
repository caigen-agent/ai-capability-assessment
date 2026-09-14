import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

const source = await readFile(new URL('../assessment.js', import.meta.url), 'utf8');
const context = {};
context.globalThis = context;
vm.runInNewContext(source, context, { filename: 'assessment.js' });
const { questions, calculateResult, getLevelIndex } = context.AIAssessment;

test('题库包含 24 题且四个维度各 6 题', () => {
  assert.equal(questions.length, 24);
  const counts = questions.reduce((acc, question) => {
    acc[question.dimension] = (acc[question.dimension] || 0) + 1;
    return acc;
  }, {});
  assert.deepEqual({ ...counts }, { clarity: 6, application: 6, execution: 6, system: 6 });
});

test('每题都有不按分值排序的 0–4 五档选项', () => {
  for (const question of questions) {
    assert.equal(question.options.length, 5);
    assert.deepEqual([...question.options.map(item => item.value)].sort(), [0, 1, 2, 3, 4]);
    assert.notDeepEqual(question.options.map(item => item.value), [0, 1, 2, 3, 4]);
  }
});

test('未完成 24 题或分值越界时拒绝计算结果', () => {
  assert.throws(() => calculateResult(Array(23).fill(4)), /24/);
  assert.throws(() => calculateResult(Array(24).fill(5)), /24/);
});

test('全部选择最高行为等级时得到 10 分和 Lv.10', () => {
  const result = calculateResult(Array(24).fill(4));
  assert.equal(result.score, 10);
  assert.deepEqual({ ...result.dimensions }, { clarity: 10, application: 10, execution: 10, system: 10 });
  assert.equal(result.level.index, 10);
  assert.equal(result.upgradeSuggestion, null);
});

test('全部选择最低行为等级时得到 0 分和 Lv.0', () => {
  const result = calculateResult(Array(24).fill(0));
  assert.equal(result.score, 0);
  assert.equal(result.level.index, 0);
});

test('等级边界与产品底稿一致', () => {
  assert.equal(getLevelIndex(0.4), 0);
  assert.equal(getLevelIndex(0.5), 1);
  assert.equal(getLevelIndex(8.5), 9);
  assert.equal(getLevelIndex(9.2), 9);
  assert.equal(getLevelIndex(9.3), 10);
});

test('关键题只生成升级建议，不再额外限制等级', () => {
  const answers = Array(24).fill(4);
  answers[22] = 1;
  const result = calculateResult(answers);
  assert.equal(result.level.index, getLevelIndex(result.score));
  assert.equal(result.level.index, 10);
  assert.equal(result.upgradeSuggestion.title, '封装一个可复用流程');
  assert.equal(result.upgradeSuggestion.dimension, 'system');
});
