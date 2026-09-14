---
version: alpha
name: "AI 能力等级测评"
description: "面向中文知识工作者的明亮、可信、以结果行动为导向的 AI 能力测评产品。"
colors:
  primary: "#0b0b0b"
  background: "#f3f2ee"
  surface: "#ffffff"
  muted: "#68707d"
  subtle: "#9a9b93"
  line: "#deded8"
  accent: "#baff32"
  success: "#1f8a5b"
  danger: "#c92a2a"
typography:
  sans:
    fontFamily: "Inter, PingFang SC, Microsoft YaHei, system-ui, sans-serif"
  data:
    fontFamily: "Inter, system-ui, sans-serif"
rounded:
  control: "0.75rem"
  card: "2.125rem"
  pill: "999px"
spacing:
  compact: "0.5rem"
  control-gap: "1rem"
  section-gap: "2.625rem"
  page-max: "87.5rem"
components:
  button: {}
  card: {}
  dialog: {}
  result-summary: {}
---

# AI 能力等级测评 Design System

## Overview

### Creative North Star

界面借用“能力体检报告”的结构：先给一个明确、可信的诊断结论，再展示四维证据和一条可以马上执行的处方。它不是考试成绩单，也不是数据驾驶舱。

### Product context and register

- **Audience and primary job:** 中文知识工作者在 4–6 分钟内完成自评，理解自己的 AI 能力等级并获得下一步练习建议。
- **Target market(s) and evidence:** 当前内容、域名和题库面向中国大陆用户；产品仅提供简体中文界面。
- **Locale(s) and language policy:** zh-CN；使用自然、直接的中文动词，不暴露计算术语。
- **Usage scene:** 桌面与手机浏览器中的低频专注任务；题目需要逐题阅读，结果需要快速截图或复制。
- **Register:** 首页偏品牌表达，答题、结果和管理后台偏产品工具。
- **Memorable signature:** 酸性绿色只标记关键行动与最终等级下方的“能力刻度线”。
- **Restraint:** 分数、维度和状态是证据层，必须服从唯一的最终等级结论。
- **Anti-references:** 不做游戏化排行榜、霓虹仪表盘或多重结论卡片，避免让用户把辅助分数误认为第二个等级。
- **Token ownership/runtime mapping:** 本文件镜像运行时的语义值；styles.css 的 :root 是公共测评页的运行时来源，后台样式保持同一黑白绿语言。

## Colors

background 与 surface 建立安静的报告纸张层次，primary 映射运行时的 --ink，承担标题和主要动作；muted、subtle、line 依次承担说明、元数据和结构线。accent 只用于主行动、选择、进度与最终等级刻度；success 和 danger 只用于真实状态。深色主题改变表面和文字值，但不改变语义优先级。

## Typography

中文正文优先使用 PingFang SC 与 Microsoft YaHei，Inter 用于拉丁字符和数字。最终等级是结果页唯一的展示型大标题；综合分采用紧凑、直立、等宽数字特征，不使用斜体。正文保持舒展行高，按钮和状态使用短句。

## Layout

公共页面最大宽度为 1400px。桌面结果页采用“结论 / 证据”双栏，窄屏按结论、四维证据、建议顺序单栏排列。间距以现有约 8px 的节奏扩展，并为动态结果保留稳定空间。

## Elevation & Depth

静态信息优先使用底色和细边框分层；大卡片使用现有低对比阴影，弹窗使用更强阴影。结果等级不放进另一张卡片，避免结论被装饰包裹。

## Shapes

按钮和紧凑指标使用胶囊形，输入框使用 12px 圆角，主要内容卡片使用约 34px 圆角。能力等级下方的短绿色刻度线是结果页的唯一表达性例外。

## Components

### Foundational visual states

可交互元素必须有默认、悬停、键盘焦点、按下、禁用或忙碌状态。成功与错误信息通过文字和语义色共同表达。减少动态偏好下关闭非必要位移。

### Buttons and actions

主要动作使用深色胶囊与绿色方向标记；次要动作为透明文字按钮。忙碌状态不得改变按钮尺寸，危险动作不借用品牌绿色。

### Navigation and data display

测评进度、四维得分和综合分是证据层。结果页只允许一个最终等级主标题；综合分必须以紧凑辅助指标呈现，四维条用于解释等级来源。

### Forms and overlays

姓名弹窗由页面自身实现，具备标题、说明、可关闭按钮、可见错误和焦点样式。字段使用真实 label；错误不依赖浏览器原生弹窗。

### Iconography

当前使用简单字符图形，仅承担方向和确认提示；有歧义的图标必须带文字或可访问名称。

### Motion

动效只用于页面进入、进度和交互反馈，采用短促缓动，不动画最终等级数值，不让文字或按钮发生布局跳动。

### Content and data visualization

语气直接、支持性强。等级是结论，分数是辅助证据，建议是下一步动作。数值保留一位小数；复制结果包含姓名、唯一等级、综合分和四维得分。

## Do's and Don'ts

- **Do:** 先呈现唯一等级，再给综合分、四维证据和行动建议。
- **Do:** 沿用黑、米白与酸性绿的既有品牌语言。
- **Don't:** 同时展示两个等级，或让辅助分数与等级争夺视觉焦点。
- **Don't:** 使用倾斜数字、巨大分数圆环、装饰性仪表盘或无意义渐变。
