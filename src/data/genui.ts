export const genUIStats = [
  { value: 57, label: 'UI样式', icon: 'layers' },
  { value: 95, label: '色彩搭配', icon: 'palette' },
  { value: 56, label: '字体搭配', icon: 'type' },
  { value: 8, label: '技术栈', icon: 'box' },
  { value: 24, label: '图表类型', icon: 'bar-chart' },
  { value: 29, label: '着陆模式', icon: 'grid' },
]

export const genUIWorkflow = [
  {
    step: 1,
    title: '输入需求',
    description: '描述页面目标、业务场景、风格偏好与关键信息。',
    tags: ['页面目标', '业务场景', '风格偏好'],
  },
  {
    step: 2,
    title: 'AI 智能推理',
    description: '识别页面类型、内容结构、组件需求与交互重点。',
    tags: ['页面类型', '内容结构', '组件需求', '交互重点'],
  },
  {
    step: 3,
    title: '匹配设计资产',
    description: '匹配品牌风格、排版规则、颜色系统与组件模式。',
    tags: ['品牌风格', '排版规则', '颜色系统', '组件模式'],
  },
  {
    step: 4,
    title: '生成代码',
    description: '输出结构化页面与可继续开发的前端代码。',
    tags: ['React', 'TypeScript', 'CSS Variables'],
  },
  {
    step: 5,
    title: '质量检查',
    description: '检查一致性、响应式、可读性与基础可用性。',
    tags: ['一致性', '响应式', '可读性', '可用性'],
  },
  {
    step: 6,
    title: '最终结果',
    description: '生成可复用、可继续迭代的业务界面。',
    tags: ['可复用', '可迭代', '可落地'],
  },
]

export const genUIFaqs = [
  {
    question: '使用 Gen UI 需要会写代码或使用 Figma 吗？',
    answer: '一期先提供轻量下载和使用说明入口，设计师可以从页面需求开始，后续由负责人补充完整流程。',
  },
  {
    question: '产出的是可交互原型还是静态页面？',
    answer: '一期以静态页面和可继续开发的代码为主，适合快速验证结构、视觉和内容组织。',
  },
  {
    question: '可以适配哪些业务场景？',
    answer: '可用于官网模块、业务页面、活动页、运营页面、组件沉淀和健康产品后台页面等场景。',
  },
  {
    question: '是否支持输出代码与二次迭代？',
    answer: '支持继续交给前端或 Codex 做二次迭代，也可以将沉淀结果反哺到设计规范与 Skill。',
  },
]
