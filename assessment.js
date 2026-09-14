(() => {
const dimensions = {
  clarity: { name: '把 AI 说明白', short: '可控力', description: '讲清要求、核实结果，让同类任务稳定交付', weight: 0.30 },
  application: { name: '把 AI 用开', short: '应用广度', description: '把 AI 用进更多真实工作、学习与生活场景', weight: 0.20 },
  execution: { name: '让 AI 真动手', short: '协作形态', description: '从聊天问答走向文件、工具与自动执行', weight: 0.25 },
  system: { name: '带着 AI 做成事', short: '主导角色', description: '定目标、做验收，把有效经验沉淀成系统', weight: 0.25 },
};

const option = (value, text) => ({ value, text });

const questions = [
  {
    dimension: 'clarity',
    scene: '要让 AI 写一封会发给客户的重要邮件，哪项最接近你的实际做法？',
    options: [
      option(2, '说明事情背景、收件人和希望达成的结果'),
      option(0, '只说“帮我写一封邮件”，生成后直接使用'),
      option(4, '给完整任务说明、参考示例和验收清单，再按标准迭代'),
      option(1, '补充主题和大致字数，主要看生成效果'),
      option(3, '说明背景、对象、目标、语气、格式和不能出现的内容'),
    ],
  },
  {
    dimension: 'clarity',
    scene: '请 AI 整理一份要交给同事的方案时，你通常怎样约定交付要求？',
    options: [
      option(4, '提供现成模板、边界情况和检查项，要求交付前自检'),
      option(1, '只补充“专业一点、详细一点”之类的要求'),
      option(3, '写明必须包含、不能遗漏的内容和判断好坏的标准'),
      option(0, '没有特别约定，先让 AI 自由发挥'),
      option(2, '会指定结构、篇幅、语气或文件格式'),
    ],
  },
  {
    dimension: 'clarity',
    scene: 'AI 第一次给出的内容不理想时，你通常怎么推进？',
    options: [
      option(1, '让它“再优化一下”，但不具体指出哪里有问题'),
      option(3, '指出具体缺口，补充限制或示例，再逐项修改'),
      option(0, '反复问同一句，或者直接放弃这次使用'),
      option(4, '让 AI 先复述目标，再按验收标准逐轮修改并比较版本'),
      option(2, '能指出一两个明显问题，并要求针对性重写'),
    ],
  },
  {
    dimension: 'clarity',
    scene: '面对一项包含研究、分析和交付物的复杂任务，你更常怎么做？',
    options: [
      option(0, '把所有要求一次发过去，等 AI 给最终答案'),
      option(2, '自己把任务拆成几步，再逐步交给 AI'),
      option(4, '先梳理依赖、风险和验收标准，再分阶段执行与复盘'),
      option(1, '先让 AI 给一个方案，后面遇到问题再说'),
      option(3, '设置阶段产物和检查点，确认无误后再进入下一步'),
    ],
  },
  {
    dimension: 'clarity',
    scene: 'AI 给出了一组会影响决策的事实或数据，你通常如何核实？',
    options: [
      option(3, '核对来源、日期和统计口径，并回看关键原文'),
      option(0, '只要读起来合理，就直接采用'),
      option(2, '要求附来源，并抽查最关键的几项'),
      option(4, '用多个权威或一手来源交叉核验，并标出未知与冲突项'),
      option(1, '再问 AI 一遍是否确定，或换个模型问同一问题'),
    ],
  },
  {
    dimension: 'clarity',
    scene: '同一类任务反复出现时，你怎样让 AI 的结果不再靠运气？',
    options: [
      option(1, '保留上次聊天记录，需要时翻出来参考'),
      option(4, '维护带版本的模板、测试样例和检查表，定期校准结果'),
      option(2, '复用一段有效提示词，再按这次情况修改'),
      option(0, '每次从头描述，结果好坏主要看当时发挥'),
      option(3, '做成带变量、示例和验收项的模板，重复任务直接套用'),
    ],
  },

  {
    dimension: 'application',
    scene: '最近 30 天，你用 AI 处理真实任务的频率更接近哪一种？',
    options: [
      option(3, '大多数工作日都会用，而且结果通常会进入正式工作'),
      option(0, '没有实际使用，或只围观别人使用'),
      option(1, '尝试过一两次，主要是聊天或体验功能'),
      option(4, '已经进入多个固定流程，不需要临时提醒才会使用'),
      option(2, '每周会独立用几次，能完成一些真实任务'),
    ],
  },
  {
    dimension: 'application',
    scene: '在搜索、阅读或学习资料时，哪项最接近你的用法？',
    options: [
      option(2, '会让 AI 搜索、解释或总结单份资料'),
      option(4, '已有稳定的研究流程，能留下来源、结论和待核实项'),
      option(0, '最近 30 天没有在这类任务中使用 AI'),
      option(3, '会比较多份资料，要求证据并围绕问题形成结构化结论'),
      option(1, '主要用来问定义、查关键词或推荐资料'),
    ],
  },
  {
    dimension: 'application',
    scene: '写作、沟通、方案或汇报中，你通常让 AI 参与到什么程度？',
    options: [
      option(1, '只做改写、润色或起标题'),
      option(3, '从梳理信息、搭结构到成稿和修改都会参与'),
      option(4, '针对不同对象有可复用流程，并持续用反馈改进质量'),
      option(0, '最近 30 天没有在这类任务中使用 AI'),
      option(2, '会用它搭大纲、出初稿或准备部分内容'),
    ],
  },
  {
    dimension: 'application',
    scene: '遇到分析、比较、决策或问题诊断时，你通常怎么用 AI？',
    options: [
      option(4, '用固定框架记录假设、证据和结果，并在事后复盘判断'),
      option(1, '让 AI 给一个看法或推荐，主要作为灵感'),
      option(2, '让 AI 列比较表、算数据或提供几个备选方案'),
      option(0, '最近 30 天没有在这类任务中使用 AI'),
      option(3, '会让 AI 检查数据、说明假设、比较方案并提示风险'),
    ],
  },
  {
    dimension: 'application',
    scene: '面对一项你原本不擅长的任务，例如做图、视频、代码或商业分析，你会怎么做？',
    options: [
      option(0, '没有借助 AI 尝试过，通常仍按原来的方式处理'),
      option(3, '完成真实交付，并用样例、工具或专业人士核验结果'),
      option(1, '照着教程或现成提示词试过，但没有独立完成'),
      option(4, '已总结出跨界方法，遇到相似陌生任务可以稳定复用'),
      option(2, '能在 AI 帮助下独立完成一个原本不会的任务'),
    ],
  },
  {
    dimension: 'application',
    scene: 'AI 目前进入了你多少类稳定的工作、学习或生活场景？',
    options: [
      option(2, '两个不同场景，例如资料整理和写作'),
      option(0, '还没有形成稳定使用场景'),
      option(4, '三个及以上场景，而且都有模板或能看见实际收益'),
      option(1, '只有一个比较窄的场景'),
      option(3, '三个及以上场景，最近 30 天都实际使用过'),
    ],
  },

  {
    dimension: 'execution',
    scene: '需要 AI 处理 PDF、Word、表格或图片时，你最常采用哪种方式？',
    options: [
      option(4, '让 AI 完成读取、处理、写回和校验，并检查最终文件'),
      option(2, '直接上传一个文件，让 AI 做提取、总结或分析'),
      option(1, '复制少量文字或数字到聊天框里处理'),
      option(3, '让 AI 综合多个文件，并直接产出新的文档、表格或图表'),
      option(0, '只进行文字聊天，没有让 AI 直接处理文件'),
    ],
  },
  {
    dimension: 'execution',
    scene: '联网搜索、深度研究、数据分析、图片或视频生成等能力，你如何选择？',
    options: [
      option(1, '偶尔使用联网搜索，其他能力很少尝试'),
      option(3, '会为一个任务组合两种以上能力，并检查中间结果'),
      option(0, '基本只使用普通文字对话'),
      option(4, '能按任务编排多种能力，保留来源并设置质量检查'),
      option(2, '能根据任务选择合适的一项扩展能力'),
    ],
  },
  {
    dimension: 'execution',
    scene: '你使用过能读写文件、运行代码、操作浏览器或调用连接器的执行型 AI 吗？',
    options: [
      option(2, '用过，并在自己监督下完成过一次真实操作'),
      option(4, '能委派多步执行，同时控制权限、留存记录并准备回滚'),
      option(0, '没有用过，AI 目前只负责给建议或生成内容'),
      option(1, '只让 AI 生成操作步骤、代码或公式，再由自己执行'),
      option(3, '经常让它直接操作，并在关键步骤确认和验收'),
    ],
  },
  {
    dimension: 'execution',
    scene: '让执行型 AI 处理重要文件或系统时，你怎样控制风险？',
    options: [
      option(3, '提前限定权限，设置检查点、验收条件和停止规则'),
      option(1, '主要在任务结束后检查结果，有问题再修'),
      option(4, '采用最小权限、隔离试跑、可回滚方案和操作记录'),
      option(0, '没用过执行型 AI，或会直接开放权限让它完成'),
      option(2, '限制处理范围，涉及重要改动时要求先确认'),
    ],
  },
  {
    dimension: 'execution',
    scene: '对于“收到输入后自动处理并输出结果”的重复任务，你做到哪一步？',
    options: [
      option(1, '仍以复制粘贴为主，只让 AI 给操作建议'),
      option(4, '流程可以定时或触发运行，并有报错处理、监控和人工兜底'),
      option(2, '自动完成其中一个步骤，例如整理、改写或生成文件'),
      option(0, '没有使用或搭建过自动处理流程'),
      option(3, '已跑通从输入、处理到输出的完整工作流'),
    ],
  },
  {
    dimension: 'execution',
    scene: '需要研究、写作和审核共同完成时，你怎样使用多个 AI 或 Agent？',
    options: [
      option(4, '能并行分工、共享上下文、处理冲突，并由统一标准验收'),
      option(0, '没有使用过多个 AI 分工'),
      option(3, '明确研究、产出和审核角色，并设计交接与返工规则'),
      option(1, '把同一个问题问多个模型，再自己挑一个答案'),
      option(2, '让不同 AI 依次完成不同步骤，但交接主要靠自己'),
    ],
  },

  {
    dimension: 'system',
    scene: 'AI 生成的内容将被正式使用时，你通常如何处理最终责任？',
    options: [
      option(2, '会核对明显事实，并按自己的表达方式修改'),
      option(4, '按可追溯的审核标准检查证据、风险和影响，再签字放行'),
      option(1, '做少量润色，只要没有明显错误就使用'),
      option(3, '根据目标判断、修改并验收，由自己对最终结果负责'),
      option(0, '通常直接照搬 AI 的答案或成品'),
    ],
  },
  {
    dimension: 'system',
    scene: '开始一项重要任务前，你怎样安排自己和 AI 的分工？',
    options: [
      option(1, '先开始做，过程中再决定哪些交给 AI'),
      option(3, '先定目标和验收标准，再明确人和 AI 各自负责什么'),
      option(0, '直接把整件事交给 AI，希望它给出完整答案'),
      option(4, '同时定义边界、风险、升级条件和最终人工签核点'),
      option(2, '先说清想要的结果，再把部分步骤交给 AI'),
    ],
  },
  {
    dimension: 'system',
    scene: '遇到有效的提示词、模板、项目说明或标准流程，你会怎样保存？',
    options: [
      option(3, '按场景整理，并记录适用条件、输入要求和示例'),
      option(0, '用完就算，主要留在临时聊天里'),
      option(2, '保存到自己的提示词或模板库，需要时复用'),
      option(4, '维护版本、测试样例和更新记录，也能让别人直接使用'),
      option(1, '收藏聊天记录或链接，但很少整理'),
    ],
  },
  {
    dimension: 'system',
    scene: '为了让 AI 更了解你的工作，你怎样整理自己的资料、案例和规则？',
    options: [
      option(1, '需要时临时上传几份资料，没有固定整理'),
      option(4, '持续维护知识来源、版本、权限和更新机制'),
      option(2, '按主题整理过资料或案例，能在项目中重复使用'),
      option(0, '主要进行通用对话，没有整理专属资料'),
      option(3, '已形成知识库或项目说明，并明确引用和使用规则'),
    ],
  },
  {
    dimension: 'system',
    scene: '你把反复出现的任务封装成可复用能力了吗？',
    options: [
      option(4, '工具有版本、说明、监控和反馈机制，其他人也能稳定复用'),
      option(2, '做过可重复使用的助手、项目模板或固定任务配置'),
      option(0, '没有封装过，每次仍从对话开始'),
      option(3, '做成 Skill、工作流或自动化工具，并用于真实任务'),
      option(1, '保存过一段较长提示词，但仍需要大量手动操作'),
    ],
  },
  {
    dimension: 'system',
    scene: '你借助 AI 做出的成果，接受过怎样的真实检验？',
    options: [
      option(1, '完成过自用草稿或演示，但没有交给别人使用'),
      option(3, '已有真实用户使用、观看、购买或正式评价'),
      option(0, '还没有做出可被别人体验或使用的成果'),
      option(4, '有重复使用或可衡量结果，并根据真实反馈持续迭代'),
      option(2, '交付给过一位同事或客户，但反馈和效果还不明确'),
    ],
  },
];

const levels = [
  { index: 0, name: '旁观者', description: '你知道 AI，但还没有真正开始使用。' },
  { index: 1, name: '尝鲜者', description: '你已经试过 AI，但目前更像把它当成一个会说话的搜索框。' },
  { index: 2, name: '对话者', description: '你开始会补充要求、追问和修改，AI 的回答不再完全靠运气。' },
  { index: 3, name: '驯化师', description: '你能把任务讲清楚、定规则、做核实，让 AI 稳定交付。' },
  { index: 4, name: '跨界者', description: '你开始借助 AI 做原本不会做的事，个人能力边界正在扩大。' },
  { index: 5, name: '织网者', description: '你不再零散使用 AI，而是在搭建自己的模板、资料和工作流程。' },
  { index: 6, name: '召唤师', description: '你已经让 AI 从回答问题升级为直接动手完成任务。' },
  { index: 7, name: '铸造师', description: '你能把有效方法封装成助手、Skill 或自动化流程，持续复用。' },
  { index: 8, name: '造物主', description: '你正在用一套 AI 系统创造经得起真实用户检验的产品或作品。' },
  { index: 9, name: '觉醒者', description: '人机协作已经成为你的默认工作方式，你还能把方法输出给别人。' },
  { index: 10, name: '一人军团', description: '你用判断力指挥一套成熟的 AI 系统，形成了接近团队级的产出能力。' },
];

function getLevelIndex(score) {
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

function getLevel(scoreOrIndex) {
  const index = Number.isInteger(scoreOrIndex) && scoreOrIndex >= 0 && scoreOrIndex <= 10
    ? scoreOrIndex
    : getLevelIndex(scoreOrIndex);
  return levels[index];
}

function getUpgradeSuggestion(answers, dimensionScores) {
  const checks = [
    {
      matches: answers[4] < 2,
      dimension: 'clarity',
      title: '建立事实核实习惯',
      action: '下次遇到会影响决策的数据，至少核对一个一手来源、日期和统计口径。',
    },
    {
      matches: answers[10] < 2,
      dimension: 'application',
      title: '完成一次经过核验的跨界任务',
      action: '选一个原本不会做的真实任务，借助 AI 完成交付，并用样例或专业人士核验。',
    },
    {
      matches: answers[20] < 2 && answers[21] < 2,
      dimension: 'system',
      title: '沉淀模板和专属上下文',
      action: '把一个有效提示词、参考资料和验收标准整理成可重复使用的项目模板。',
    },
    {
      matches: answers[14] < 2,
      dimension: 'execution',
      title: '让执行型 AI 真正动手',
      action: '选择一个低风险任务，让 AI 实际操作一次文件或工具，并在关键步骤验收。',
    },
    {
      matches: answers[22] < 2,
      dimension: 'system',
      title: '封装一个可复用流程',
      action: '把反复出现的任务做成助手、Skill 或自动化流程，并至少复用一次。',
    },
    {
      matches: answers[23] < 3,
      dimension: 'system',
      title: '让成果接受真实用户检验',
      action: '把一个 AI 成果交给真实同事、客户或用户使用，并记录反馈后迭代。',
    },
    {
      matches: [dimensionScores.clarity, dimensionScores.execution, dimensionScores.system].some(score => score < 8),
      dimension: Object.entries({
        clarity: dimensionScores.clarity,
        execution: dimensionScores.execution,
        system: dimensionScores.system,
      }).sort((a, b) => a[1] - b[1])[0][0],
      title: '补齐关键能力短板',
      action: '从当前最低的一项能力开始，连续练习一个真实任务，并记录可复用的做法。',
    },
    {
      matches: Object.values(dimensionScores).some(score => score < 9) || answers[22] !== 4 || answers[23] !== 4,
      dimension: Object.entries(dimensionScores).sort((a, b) => a[1] - b[1])[0][0],
      title: '让四维能力稳定协同',
      action: '用同一项真实任务同时练习讲清要求、调用工具、验收结果和沉淀流程。',
    },
  ];

  return checks.find(check => check.matches) || null;
}

function calculateResult(answers) {
  if (!Array.isArray(answers) || answers.length !== questions.length || answers.some(value => !Number.isInteger(value) || value < 0 || value > 4)) {
    throw new Error('需要完成全部 24 道题');
  }

  const totals = { clarity: 0, application: 0, execution: 0, system: 0 };
  questions.forEach((question, index) => { totals[question.dimension] += answers[index]; });
  const exactDimensionScores = Object.fromEntries(
    Object.entries(totals).map(([key, value]) => [key, (value / 24) * 10]),
  );
  const dimensionScores = Object.fromEntries(
    Object.entries(exactDimensionScores).map(([key, value]) => [key, Math.round(value * 10) / 10]),
  );
  const weightedScore = Object.entries(exactDimensionScores)
    .reduce((sum, [key, value]) => sum + value * dimensions[key].weight, 0);
  const score = Math.round(weightedScore * 10) / 10;
  const levelIndex = getLevelIndex(score);
  const sorted = Object.entries(dimensionScores).sort((a, b) => b[1] - a[1]);
  const upgradeSuggestion = getUpgradeSuggestion(answers, dimensionScores);

  return {
    score,
    dimensions: dimensionScores,
    level: levels[levelIndex],
    upgradeSuggestion,
    strongest: sorted[0][0],
    focus: sorted.at(-1)[0],
  };
}

globalThis.AIAssessment = { dimensions, questions, levels, getLevel, getLevelIndex, getUpgradeSuggestion, calculateResult };
})();
