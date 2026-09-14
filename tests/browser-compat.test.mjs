import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import vm from 'node:vm';

test('评分模块可作为普通浏览器脚本加载并暴露全局接口', async () => {
  const source = await readFile(new URL('../assessment.js', import.meta.url), 'utf8');
  const browserGlobal = {};
  browserGlobal.globalThis = browserGlobal;

  vm.runInNewContext(source, browserGlobal, { filename: 'assessment.js' });

  assert.equal(browserGlobal.AIAssessment.questions.length, 24);
  assert.equal(typeof browserGlobal.AIAssessment.calculateResult, 'function');
});

test('结果页只展示最终等级，不再输出另一个综合等级', async () => {
  const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  const htmlSource = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const cssSource = await readFile(new URL('../styles.css', import.meta.url), 'utf8');
  assert.doesNotMatch(appSource, /综合表现达到 Lv\./);
  assert.doesNotMatch(appSource, /result\.gate|initialLevel/);
  assert.match(htmlSource, /class="score-summary"/);
  assert.doesNotMatch(htmlSource, /class="score-orbit"/);
  assert.doesNotMatch(cssSource, /\.score-orbit/);
});

test('首页默认不弹姓名框，点击开始后再弹出且支持关闭', async () => {
  const htmlSource = await readFile(new URL('../index.html', import.meta.url), 'utf8');
  const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(htmlSource, /class="name-modal-backdrop" id="nameModal"/);
  assert.doesNotMatch(htmlSource, /modal-step|开始前/);
  assert.match(htmlSource, /id="nameModalClose"/);
  assert.match(appSource, /startButton'\)\.addEventListener\('click', openNameModal\)/);
  assert.doesNotMatch(appSource, /setTheme\([^\n]+\);\s*openNameModal\(\);/);
});

test('复制结果包含参与者姓名', async () => {
  const appSource = await readFile(new URL('../app.js', import.meta.url), 'utf8');
  assert.match(appSource, /姓名：\$\{participantName\}/);
  assert.doesNotMatch(appSource, /window\.prompt|\bprompt\s*\(/);
});

test('管理后台使用独立的纯密码登录页', async () => {
  const loginHtml = await readFile(new URL('../admin-login.html', import.meta.url), 'utf8');
  const serverSource = await readFile(new URL('../server.py', import.meta.url), 'utf8');
  assert.match(loginHtml, /type="password"/);
  assert.doesNotMatch(loginHtml, /type="(?:text|email)"[^>]*name="username"/);
  assert.match(serverSource, /HttpOnly/);
  assert.match(serverSource, /SameSite=Strict/);
});
