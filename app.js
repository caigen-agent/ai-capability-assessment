const DIMENSIONS = [
  {
    key: "control",
    name: "把 AI 说明白",
    short: "可控力",
    description: "讲清要求，核实结果，让 AI 稳定交付",
  },
  {
    key: "breadth",
    name: "把 AI 用开",
    short: "应用广度",
    description: "把 AI 用进更多真实工作和生活场景",
  },
  {
    key: "form",
    name: "让 AI 真动手",
    short: "协作形态",
    description: "从聊天问答走向文件、工具和自动执行",
  },
  {
    key: "role",
    name: "带着 AI 做成事",
    short: "主导角色",
    description: "定目标、做验收，把经验沉淀成系统",
  },
];

const QUESTIONS = [
  ["control", "我提问时，会说明事情的背景、目标，以及结果是给谁看的。"],
  ["control", "我会告诉 AI 输出的格式、长度、语气、限制条件或判断标准。"],
  ["control", "AI 第一次回答不理想时，我能指出具体问题，并通过追问让它逐步改好。"],
  ["control", "面对复杂任务，我会让 AI 分步骤完成，而不是一次把所有要求塞给它。"],
  ["control", "涉及事实、数据或专业判断时，我会要求依据，并用搜索、原文或其他来源核实。"],
  ["control", "对经常重复的任务，我已经能让 AI 按相近标准稳定产出，而不是每次碰运气。"],
  ["breadth", "最近 30 天，我每周都会用 AI 处理真实任务，而不只是随便聊天或尝鲜。"],
  ["breadth", "我会用 AI 处理资料搜索、阅读、整理、总结或学习。"],
  ["breadth", "我会用 AI 完成写作、沟通、方案、汇报或内容表达。"],
  ["breadth", "我会用 AI 做分析、比较、决策辅助、数据处理或问题诊断。"],
  ["breadth", "我曾用 AI 完成自己原本不擅长的任务，例如做图、视频、代码、数据、法律或商业分析。"],
  ["breadth", "AI 已经稳定进入我三个及以上的工作或生活场景。"],
  ["form", "除了打字聊天，我会上传 PDF、Word、表格、图片或其他文件让 AI 直接处理。"],
  ["form", "我会根据任务使用联网搜索、深度研究、数据分析、图片或视频生成等功能。"],
  ["form", "我使用过能直接读写文件、运行代码、操作浏览器或调用外部工具的 AI。"],
  ["form", "我能给执行型 AI 设定权限、检查点和验收条件，避免它做错或越界。"],
  ["form", "我搭建或实际使用过收到输入后自动处理并输出结果的工作流。"],
  ["form", "我设计或使用过多个 AI 分工协作的流程，例如研究、写作、审核分别处理。"],
  ["role", "我不会直接照搬 AI 的答案，会根据目标判断、修改并为最终结果负责。"],
  ["role", "我会先定义结果和验收标准，再决定哪些部分自己做、哪些部分交给 AI。"],
  ["role", "我保存并复用过有效的提示词、模板、项目说明或标准流程。"],
  ["role", "我整理过自己的资料、案例、作品或规则，让 AI 更了解我的工作。"],
  ["role", "我把反复出现的任务封装成了可复用的助手、Skill、工作流或自动化工具。"],
  ["role", "我曾借助 AI 做出可被别人真实使用、观看、购买或评价的产品、作品或业务成果。"],
].map(([dimension, text], index) => ({ id: index + 1, dimension, text }));

const OPTIONS = [
  ["从未做过", 0],
  ["偶尔做过", 1],
  ["有时会做", 2],
  ["经常这样做", 3],
  ["已形成固定方法", 4],
];

const LEVELS = [
  ["旁观者", "你知道 AI，但还没有真正开始使用。"],
  ["尝鲜者", "你已经试过 AI，但目前更像把它当成一个会说话的搜索框。"],
  ["对话者", "你开始会补充要求、追问和修改，AI 的回答不再完全靠运气。"],
  ["驯化师", "你能把任务讲清楚、定规则、做核实，让 AI 稳定交付。"],
  ["跨界者", "你开始借助 AI 做原本不会做的事，个人能力边界正在扩大。"],
  ["织网者", "你不再零散使用 AI，而是在搭建自己的模板、资料和工作流程。"],
  ["召唤师", "你已经让 AI 从回答问题升级为直接动手完成任务。"],
  ["铸造师", "你能把有效方法封装成助手、Skill 或自动化流程，持续复用。"],
  ["造物主", "你正在用一套 AI 系统创造经得起真实用户检验的产品或作品。"],
  ["觉醒者", "人机协作已经成为你的默认工作方式，你还能把方法输出给别人。"],
  ["一人军团", "你用判断力指挥一套成熟的 AI 系统，形成了接近团队级的产出能力。"],
].map(([name, summary], level) => ({ level, name, summary }));

const ACTIONS = [
  "打开一款常用 AI，完成一次与你真实需求有关的对话。",
  "下一次提问时，多补充目标、背景和输出要求。",
  "选一个真实任务，至少追问三轮，把结果修改到可直接使用。",
  "为一个高频任务写下固定模板，并加入核实和验收要求。",
  "选择一个陌生领域任务，让 AI 带你完成并核实关键结果。",
  "把每周重复的任务拆成固定步骤，保存模板和所需资料。",
  "让执行型 AI 从读取文件开始，完成处理、检查和输出。",
  "把一个重复流程封装成可复用助手、Skill 或自动化工作流。",
  "发布一个由 AI 深度参与的产品或作品，收集真实用户反馈。",
  "把你的人机协作方法写成别人可以复用的一套操作说明。",
  "审计你的 AI 系统，明确哪些判断必须由你负责，哪些执行可以继续自动化。",
];

const STORAGE_KEY = "ai-level-test-state-v1";
const THEME_KEY = "ai-level-test-theme";
const app = document.querySelector("#app");
const toast = document.querySelector(".toast");

let state = loadState();
let toastTimer;

function loadState() {
  try {
    const stored = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (stored && Array.isArray(stored.answers)) {
      const answers = stored.answers
        .slice(0, QUESTIONS.length)
        .concat(Array(QUESTIONS.length).fill(null))
        .slice(0, QUESTIONS.length)
        .map((answer) => (Number.isInteger(answer) && answer >= 0 && answer <= 4 ? answer : null));
      return {
        view: stored.view || "home",
        current:
          Number.isInteger(stored.current) && stored.current >= 0 && stored.current < QUESTIONS.length
            ? stored.current
            : 0,
        answers,
      };
    }
  } catch {}
  return { view: "home", current: 0, answers: Array(QUESTIONS.length).fill(null) };
}

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function render() {
  if (state.view === "test") renderQuestion();
  else if (state.view === "result") renderResult();
  else renderHome();
  app.focus({ preventScroll: true });
}

function renderHome() {
  const hasProgress = state.answers.some((answer) => answer !== null);
  app.innerHTML = `
    <section class="home fade-in">
      <div>
        <p class="eyebrow">24 道真实行为题</p>
        <h1 class="hero-title">你会用 AI，还是只会<strong>问 AI</strong>？</h1>
        <p class="hero-copy">测出你的 AI 能力等级，看清优势、短板，以及下一步最值得练的能力。</p>
        <div class="hero-actions">
          <button class="button button-primary" type="button" data-action="${hasProgress ? "continue" : "start"}">
            ${hasProgress ? "继续测评" : "开始测评"} <span class="arrow" aria-hidden="true">→</span>
          </button>
          ${hasProgress ? '<button class="button button-secondary" type="button" data-action="restart">重新开始</button>' : ""}
          <span class="time-note">约 4-6 分钟</span>
        </div>
      </div>
      <div class="dimension-map" aria-label="测评的四个能力维度">
        ${DIMENSIONS.map(
          (dimension, index) => `
            <article class="dimension-card">
              <span class="dimension-number">0${index + 1}</span>
              <h2>${dimension.name}</h2>
              <p>${dimension.description}</p>
            </article>`,
        ).join("")}
      </div>
    </section>
  `;
}

function renderQuestion() {
  const question = QUESTIONS[state.current];
  const dimension = DIMENSIONS.find((item) => item.key === question.dimension);
  const answered = state.answers.filter((answer) => answer !== null).length;
  const selected = state.answers[state.current];
  const progress = Math.round((answered / QUESTIONS.length) * 100);

  app.innerHTML = `
    <section class="test-shell fade-in">
      <div class="test-topbar">
        <div>
          <div class="progress-meta">
            <span>已完成 ${answered} / ${QUESTIONS.length}</span>
            <span>${progress}%</span>
          </div>
          <div class="progress-track" aria-label="答题进度 ${progress}%">
            <div class="progress-fill" style="--progress:${progress}%"></div>
          </div>
        </div>
        <span class="dimension-chip">${dimension.name}</span>
      </div>

      <article class="question-panel">
        <span class="question-kicker">问题 ${String(question.id).padStart(2, "0")}</span>
        <h1 class="question-title">${question.text}</h1>
        <div class="options" role="radiogroup" aria-label="请选择最符合你的情况">
          ${OPTIONS.map(
            ([label, value]) => `
              <button
                class="option ${selected === value ? "selected" : ""}"
                type="button"
                role="radio"
                aria-checked="${selected === value}"
                data-answer="${value}"
              >
                <span class="option-value">${value}</span>
                <span class="option-label">${label}</span>
              </button>`,
          ).join("")}
        </div>
      </article>

      <nav class="question-nav" aria-label="答题导航">
        <button class="button button-secondary" type="button" data-action="previous" ${state.current === 0 ? "disabled" : ""}>上一题</button>
        <span class="question-hint">按最近 30 天的真实行为作答</span>
        <button class="button button-primary" type="button" data-action="next" ${selected === null ? "disabled" : ""}>
          ${state.current === QUESTIONS.length - 1 ? "查看结果" : "下一题"}
        </button>
      </nav>
    </section>
  `;
}

function getScores() {
  const scores = {};
  DIMENSIONS.forEach((dimension) => {
    const values = QUESTIONS.map((question, index) =>
      question.dimension === dimension.key ? state.answers[index] : null,
    ).filter((value) => value !== null);
    scores[dimension.key] = Number(((values.reduce((sum, value) => sum + value, 0) / 24) * 10).toFixed(1));
  });
  return scores;
}

function scoreToLevel(score) {
  if (score < 0.5) return 0;
  if (score < 1.5) return 1;
  if (score < 2.5) return 2;
  if (score < 3.5) return 3;
  if (score < 4.5) return 4;
  if (score < 5.5) return 5;
  if (score < 6.5) return 6;
  if (score < 7.5) return 7;
  if (score < 8.5) return 8;
  if (score < 9.3) return 9;
  return 10;
}

function getAssessment() {
  const scores = getScores();
  const composite = Number(
    (
      scores.control * 0.3 +
      scores.breadth * 0.2 +
      scores.form * 0.25 +
      scores.role * 0.25
    ).toFixed(1),
  );
  const initialLevel = scoreToLevel(composite);
  let cap = 10;
  let gate = "";

  const gates = [
    [state.answers[4] < 2, 2, "你还没有形成稳定的事实核实习惯。"],
    [state.answers[10] < 2, 3, "你还没有真正用 AI 跨出自己的熟悉领域。"],
    [state.answers[20] < 2 && state.answers[21] < 2, 4, "你还没有把模板和个人资料沉淀成可复用的上下文。"],
    [state.answers[14] < 2, 5, "你还没有稳定使用能直接操作文件或工具的执行型 AI。"],
    [state.answers[22] < 2, 6, "你还没有把有效方法封装成可复用工具或流程。"],
    [state.answers[23] < 3, 7, "你的 AI 产出还需要接受更多真实用户或业务结果的检验。"],
    [Math.min(scores.control, scores.form, scores.role) < 8, 8, "高阶能力还不够均衡，控制、执行和主导能力需要同时达到稳定水平。"],
    [Math.min(...Object.values(scores)) < 9 || state.answers[22] !== 4 || state.answers[23] !== 4, 9, "一人军团要求四维高度均衡，并拥有成熟工具和真实成果。"],
  ];

  gates.forEach(([triggered, levelCap, message]) => {
    if (triggered && levelCap < cap) {
      cap = levelCap;
      gate = message;
    }
  });

  const level = Math.min(initialLevel, cap);
  const ranked = DIMENSIONS.map((dimension) => ({
    ...dimension,
    score: scores[dimension.key],
  })).sort((a, b) => b.score - a.score);

  return {
    scores,
    composite,
    initialLevel,
    level,
    gate: initialLevel > level ? gate : "",
    strongest: ranked[0],
    weakest: ranked[ranked.length - 1],
  };
}

function radarSvg(scores) {
  const center = 160;
  const radius = 112;
  const axes = [
    [160, 48],
    [272, 160],
    [160, 272],
    [48, 160],
  ];
  const rings = [0.25, 0.5, 0.75, 1]
    .map((factor) => {
      const points = axes
        .map(([x, y]) => `${center + (x - center) * factor},${center + (y - center) * factor}`)
        .join(" ");
      return `<polygon points="${points}" fill="none" stroke="currentColor" opacity="0.14" />`;
    })
    .join("");
  const values = [scores.control, scores.breadth, scores.role, scores.form];
  const valuePoints = axes
    .map(([x, y], index) => {
      const factor = values[index] / 10;
      return `${center + (x - center) * factor},${center + (y - center) * factor}`;
    })
    .join(" ");

  return `
    <svg class="radar-canvas" viewBox="0 0 320 320" role="img" aria-label="四维能力雷达图">
      <g color="var(--text)" stroke-width="1">
        ${rings}
        <line x1="160" y1="48" x2="160" y2="272" stroke="currentColor" opacity="0.12" />
        <line x1="48" y1="160" x2="272" y2="160" stroke="currentColor" opacity="0.12" />
      </g>
      <polygon points="${valuePoints}" fill="var(--accent)" fill-opacity="0.38" stroke="var(--accent-strong)" stroke-width="3" />
      ${valuePoints
        .split(" ")
        .map((point) => {
          const [cx, cy] = point.split(",");
          return `<circle cx="${cx}" cy="${cy}" r="5" fill="var(--accent-strong)" stroke="var(--surface-solid)" stroke-width="3" />`;
        })
        .join("")}
      <circle cx="160" cy="160" r="${radius + 20}" fill="none" stroke="var(--line)" stroke-width="1" />
    </svg>
  `;
}

function renderResult() {
  if (state.answers.some((answer) => answer === null)) {
    state.view = "test";
    state.current = Math.max(0, state.answers.findIndex((answer) => answer === null));
    saveState();
    renderQuestion();
    return;
  }

  const assessment = getAssessment();
  const level = LEVELS[assessment.level];
  const scoreGap = assessment.strongest.score - assessment.weakest.score;
  const isBalanced = scoreGap <= 0.5;
  const strengthText = isBalanced
    ? `你的四项能力差距很小，能力结构比较均衡。当前最高项为${assessment.strongest.name}，得分 ${assessment.strongest.score}。`
    : `${assessment.strongest.name}是你目前最稳定的能力，得分 ${assessment.strongest.score}。${assessment.strongest.description}。`;
  const weakText =
    assessment.weakest.score >= 9
      ? `你没有明显短板。接下来应关注系统质量和真实成果，而不是继续堆叠工具。`
      : isBalanced
        ? `你暂时没有特别突出的短板。${assessment.weakest.name}得分 ${assessment.weakest.score}，可以作为下一步优先练习的方向。`
        : `${assessment.weakest.name}得分 ${assessment.weakest.score}，它是你升级时最值得优先补齐的一块。${assessment.weakest.description}。`;

  app.innerHTML = `
    <section class="result fade-in">
      <div class="result-hero">
        <div>
          <span class="level-label">你的 AI 能力等级 Lv.${assessment.level}</span>
          <h1 class="result-title">${level.name}</h1>
          <p class="result-summary">${level.summary}</p>
          <div class="score-line">
            <strong>${assessment.composite}</strong>
            <span>综合能力分 / 10</span>
          </div>
          ${
            assessment.gate
              ? `<div class="gate-note">你的综合表现原本达到 Lv.${assessment.initialLevel}，当前认证等级受关键能力门槛影响。${assessment.gate}</div>`
              : ""
          }
        </div>
        <div class="radar-wrap">
          ${radarSvg(assessment.scores)}
          <span class="radar-label top">说明白 <strong>${assessment.scores.control}</strong></span>
          <span class="radar-label right">用得开 <strong>${assessment.scores.breadth}</strong></span>
          <span class="radar-label bottom">做成事 <strong>${assessment.scores.role}</strong></span>
          <span class="radar-label left">真动手 <strong>${assessment.scores.form}</strong></span>
        </div>
      </div>

      <div class="result-details">
        <article class="insight insight-accent">
          <h2>你的优势</h2>
          <p>${strengthText}</p>
        </article>
        <article class="insight">
          <h2>${assessment.weakest.score >= 9 || isBalanced ? "下一步重点" : "当前短板"}</h2>
          <p>${weakText}</p>
        </article>
        <article class="insight insight-wide">
          <div>
            <span class="action-number">7天</span>
          </div>
          <div>
            <h2>只练这一件事</h2>
            <p>${ACTIONS[assessment.level]}</p>
            <div class="result-actions">
              <button class="button button-primary" type="button" data-action="share">复制结果</button>
              <button class="button button-secondary" type="button" data-action="restart">重新测评</button>
            </div>
          </div>
        </article>
      </div>
    </section>
  `;
}

function startTest(reset = false) {
  if (reset) {
    state.answers = Array(QUESTIONS.length).fill(null);
    state.current = 0;
  } else {
    const firstMissing = state.answers.findIndex((answer) => answer === null);
    state.current = firstMissing >= 0 ? firstMissing : state.current;
  }
  state.view = "test";
  saveState();
  render();
}

function setAnswer(value) {
  state.answers[state.current] = value;
  saveState();
  renderQuestion();
}

function nextQuestion() {
  if (state.answers[state.current] === null) return;
  if (state.current === QUESTIONS.length - 1) {
    state.view = "result";
  } else {
    state.current += 1;
  }
  saveState();
  render();
}

function previousQuestion() {
  if (state.current === 0) return;
  state.current -= 1;
  saveState();
  render();
}

function showToast(message) {
  clearTimeout(toastTimer);
  toast.textContent = message;
  toast.classList.add("show");
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

async function shareResult() {
  const assessment = getAssessment();
  const level = LEVELS[assessment.level];
  const text = `我的 AI 能力等级是 Lv.${assessment.level} ${level.name}，综合分 ${assessment.composite}/10。优势：${assessment.strongest.name}；下一步重点：${assessment.weakest.name}。`;
  try {
    await navigator.clipboard.writeText(text);
    showToast("测评结果已复制");
  } catch {
    showToast("复制失败，请手动记录结果");
  }
}

function setTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem(THEME_KEY, theme);
  const label = document.querySelector(".theme-label");
  if (label) label.textContent = theme === "dark" ? "浅色" : "深色";
}

function initTheme() {
  const stored = localStorage.getItem(THEME_KEY);
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
  setTheme(stored || (systemDark ? "dark" : "light"));
}

document.addEventListener("click", (event) => {
  const answerButton = event.target.closest("[data-answer]");
  if (answerButton) {
    setAnswer(Number(answerButton.dataset.answer));
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) return;

  const action = actionButton.dataset.action;
  if (action === "start") startTest(true);
  if (action === "continue") startTest(false);
  if (action === "next") nextQuestion();
  if (action === "previous") previousQuestion();
  if (action === "restart") startTest(true);
  if (action === "share") shareResult();
  if (action === "home") {
    event.preventDefault();
    state.view = "home";
    saveState();
    render();
  }
  if (action === "theme") {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
  }
});

document.addEventListener("keydown", (event) => {
  if (state.view !== "test") return;
  if (/^[1-5]$/.test(event.key)) setAnswer(Number(event.key) - 1);
  if (event.key === "ArrowRight") nextQuestion();
  if (event.key === "ArrowLeft") previousQuestion();
});

initTheme();
render();
