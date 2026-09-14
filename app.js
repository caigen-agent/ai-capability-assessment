const { questions, dimensions, calculateResult } = globalThis.AIAssessment;

const screens = [...document.querySelectorAll('.screen')];
const answers = Array(questions.length).fill(null);
let current = 0;
let optionOrders = createOptionOrders();
let participantName = '';
let submissionId = createSubmissionId();

const $ = id => document.getElementById(id);
const showScreen = id => {
  screens.forEach(screen => screen.classList.toggle('is-active', screen.id === id));
  window.scrollTo({ top: 0, behavior: 'smooth' });
};

function renderQuestion() {
  const question = questions[current];
  $('dimensionLabel').textContent = participantName ? `${participantName} · 最近 30 天真实行为` : '最近 30 天真实行为';
  $('questionNumber').textContent = String(current + 1).padStart(2, '0');
  $('questionText').textContent = question.scene;
  $('progressBar').style.width = `${((current + 1) / questions.length) * 100}%`;
  $('answeredCount').textContent = `已完成 ${answers.filter(value => value !== null).length} / 24`;
  $('prevButton').disabled = current === 0;
  $('nextButton').disabled = answers[current] === null;
  $('nextButton').textContent = current === questions.length - 1 ? '查看结果 →' : '下一题 →';
  const optionsFragment = document.createDocumentFragment();
  optionOrders[current].forEach((optionIndex, displayIndex) => {
    const option = question.options[optionIndex];
    const button = document.createElement('button');
    button.type = 'button';
    button.className = `option ${answers[current] === option.value ? 'is-selected' : ''}`;
    button.dataset.optionIndex = String(optionIndex);
    button.setAttribute('aria-pressed', String(answers[current] === option.value));

    const key = document.createElement('span');
    key.className = 'option-key';
    key.textContent = String(displayIndex + 1);
    const label = document.createElement('span');
    label.textContent = option.text;
    const check = document.createElement('span');
    check.className = 'option-check';
    check.setAttribute('aria-hidden', 'true');
    check.textContent = '✓';
    button.append(key, label, check);
    button.addEventListener('click', () => selectAnswer(option.value));
    optionsFragment.append(button);
  });
  $('optionsPanel').replaceChildren(optionsFragment);
}

function createOptionOrders() {
  return questions.map(question => {
    const order = question.options.map((_, index) => index);
    for (let index = order.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [order[index], order[swapIndex]] = [order[swapIndex], order[index]];
    }
    return order;
  });
}

function createSubmissionId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID();
  return `result-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function openNameModal() {
  $('nameModal').classList.add('is-open');
  document.body.classList.add('modal-open');
  requestAnimationFrame(() => $('participantName').focus());
}

function closeNameModal() {
  $('nameModal').classList.remove('is-open');
  document.body.classList.remove('modal-open');
}

function startAssessment() {
  current = answers.findIndex(value => value === null);
  if (current < 0) current = 0;
  renderQuestion();
  closeNameModal();
  showScreen('quizScreen');
}

function confirmParticipant() {
  const name = $('participantName').value.trim();
  if (!name) {
    $('nameError').textContent = '请输入姓名后再开始测评。';
    $('participantName').focus();
    return;
  }
  participantName = name;
  $('nameError').textContent = '';
  startAssessment();
}

function selectAnswer(value) {
  answers[current] = value;
  renderQuestion();
}

function next() {
  if (answers[current] === null) return;
  if (current < questions.length - 1) { current += 1; renderQuestion(); }
  else renderResult();
}

function renderResult() {
  const result = calculateResult(answers);
  $('resultKicker').textContent = `${participantName} 的 AI 能力画像`;
  $('scoreValue').textContent = result.score.toFixed(1);
  $('scoreSummary').setAttribute('aria-label', `综合分 ${result.score.toFixed(1)}，满分 10 分`);
  $('resultTitle').textContent = `Lv.${result.level.index} ${result.level.name}`;
  $('resultDescription').textContent = result.level.description;
  const dimensionsFragment = document.createDocumentFragment();
  Object.entries(result.dimensions).forEach(([key, score], index) => {
    const row = document.createElement('article');
    row.className = 'dimension-row';

    const label = document.createElement('div');
    const number = document.createElement('span');
    number.textContent = `0${index + 1}`;
    const heading = document.createElement('h3');
    heading.textContent = dimensions[key].name;
    label.append(number, heading);

    const line = document.createElement('div');
    line.className = 'score-line';
    const fill = document.createElement('span');
    fill.style.width = `${score * 10}%`;
    line.append(fill);

    const value = document.createElement('strong');
    value.textContent = score.toFixed(1);
    row.append(label, line, value);
    dimensionsFragment.append(row);
  });
  $('dimensionResults').replaceChildren(dimensionsFragment);
  const focus = dimensions[result.upgradeSuggestion?.dimension || result.focus];
  const strongest = dimensions[result.strongest];
  $('focusTitle').textContent = result.upgradeSuggestion
    ? result.upgradeSuggestion.title
    : `继续放大「${strongest.short}」`;
  $('focusText').textContent = result.upgradeSuggestion
    ? `你的优势是「${strongest.short}」，当前优先补齐「${focus.short}」。${result.upgradeSuggestion.action}`
    : '你的四项能力已经非常稳定。继续用真实任务验证结果，并把成熟方法分享给更多人。';
  showScreen('resultScreen');
  void saveResult(result);
}

async function saveResult(result) {
  const status = $('saveStatus');
  status.className = 'save-status is-saving';
  status.textContent = '正在保存测评记录…';
  try {
    const response = await fetch('/api/results', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        submissionId,
        name: participantName,
        score: result.score,
        levelIndex: result.level.index,
        levelName: result.level.name,
        dimensions: result.dimensions,
        answers,
      }),
    });
    if (!response.ok) throw new Error('save failed');
    status.className = 'save-status is-success';
    status.textContent = '测评记录已保存';
  } catch {
    status.className = 'save-status is-error';
    status.textContent = '记录保存失败，请保持页面开启并稍后重试。';
  }
}

$('participantName').addEventListener('input', () => {
  const hasName = Boolean($('participantName').value.trim());
  $('nameStartButton').disabled = !hasName;
  if (hasName) $('nameError').textContent = '';
});
$('participantName').addEventListener('keydown', event => {
  if (event.key === 'Enter' && $('participantName').value.trim()) confirmParticipant();
});
$('nameStartButton').addEventListener('click', confirmParticipant);
$('startButton').addEventListener('click', openNameModal);
$('nameModalClose').addEventListener('click', closeNameModal);
$('nameModal').addEventListener('click', event => {
  if (event.target === $('nameModal')) closeNameModal();
});
$('homeButton').addEventListener('click', () => showScreen('homeScreen'));
$('prevButton').addEventListener('click', () => { if (current > 0) { current -= 1; renderQuestion(); } });
$('nextButton').addEventListener('click', next);
$('retryButton').addEventListener('click', () => {
  answers.fill(null);
  optionOrders = createOptionOrders();
  submissionId = createSubmissionId();
  current = 0;
  renderQuestion();
  showScreen('quizScreen');
});
$('copyButton').addEventListener('click', async () => {
  const result = calculateResult(answers);
  const text = `姓名：${participantName}\nAI 能力等级：Lv.${result.level.index} ${result.level.name}（综合分 ${result.score.toFixed(1)} / 10）\n${Object.entries(result.dimensions).map(([key, value]) => `${dimensions[key].short} ${value.toFixed(1)}`).join('｜')}`;
  try {
    if (!navigator.clipboard?.writeText) throw new Error('clipboard unavailable');
    await navigator.clipboard.writeText(text);
    $('copyButton').firstChild.textContent = '已复制 ';
  } catch {
    $('copyButton').firstChild.textContent = '复制失败，请重试 ';
  }
});

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  $('themeLabel').textContent = theme === 'dark' ? '浅色' : '深色';
  try { localStorage.setItem('ai-assessment-theme', theme); } catch {}
}
function getSavedTheme() {
  try { return localStorage.getItem('ai-assessment-theme'); } catch { return null; }
}
$('themeToggle').addEventListener('click', () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark'));
setTheme(getSavedTheme() || 'light');

document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && $('nameModal').classList.contains('is-open')) {
    closeNameModal();
    return;
  }
  if (!$('quizScreen').classList.contains('is-active')) return;
  const value = Number(event.key);
  if (value >= 1 && value <= 5) {
    const optionIndex = optionOrders[current][value - 1];
    selectAnswer(questions[current].options[optionIndex].value);
  }
  if (event.key === 'ArrowLeft' && current > 0) { current -= 1; renderQuestion(); }
  if (event.key === 'Enter') next();
});
