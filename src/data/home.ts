export const homeHero = {
  eyebrow: 'EXPERIENCE DESIGN STUDIO',
  title: 'Designing Future Health Experiences',
  description:
    '我们与具有前瞻思维的医疗组织合作，运用人性化、智能化、具影响力的设计，打造未来健康体验。',
  primaryAction: { label: '探索设计系统', href: '/guidelines' },
  secondaryAction: { label: '了解我们', href: '/gen-ui' },
}

export const skillHighlights = [
  {
    title: '设计风格',
    description: '现代化、医疗科技、极简主义、信息友好、Aurora UI 等 45+ 风格。',
    tags: ['极简', '医疗科技', 'Aurora UI'],
    icon: 'chart',
  },
  {
    title: '色彩搭配',
    description: '基于场景、电子病历、医患沟通、健康科普等提供色彩方案，保障对比度与可读性。',
    tags: ['主色', '中性色', '语义色'],
    icon: 'palette',
  },
  {
    title: '排版',
    description: '基于中文排版规范，集成 Google Fonts、Tailwind 配置和排版最佳实践。',
    tags: ['文字样式', '间距', '排版规范'],
    icon: 'text',
  },
  {
    title: '图表类型',
    description: '提供折线图、柱状图、饼图、仪表盘、Chart.js、Recharts、Echarts 等可视化方案。',
    tags: ['趋势', '对比', '分布'],
    icon: 'bars',
  },
  {
    title: '组件模式',
    description: '14 种常用组件模式与用法，覆盖 CTA、表单、卡片、导航等高频场景。',
    tags: ['表单', '卡片', '导航', '数据展示'],
    icon: 'blocks',
  },
  {
    title: '用户体验指南',
    description: '表单、可用性、无障碍、动效等体验方法与设计建议，提升产品体验一致性。',
    tags: ['无障碍', 'A11y', '动效'],
    icon: 'gear',
  },
]

export const guidelineHighlights = [
  {
    title: '用色',
    description: '色彩体系与应用规范',
    detail: '品牌色 / 中性色 / 语义色',
    href: '/guidelines#to-c',
    tone: 'lavender',
    icon: 'brain',
  },
  {
    title: '排版',
    description: '字体体系与排版规范',
    detail: '字体 / 字重 / 行高 / 间距',
    href: '/guidelines#to-d',
    tone: 'mint',
    icon: 'type',
  },
  {
    title: 'Icon',
    description: '图标风格与使用规范',
    detail: '线性 / 填充 / 尺寸规范',
    href: '/guidelines#ai',
    tone: 'warm',
    icon: 'star',
  },
  {
    title: 'IP',
    description: 'IP 形象与使用规范',
    detail: '形象延展 / 场景应用',
    href: '/guidelines#to-h',
    tone: 'pink',
    icon: 'bot',
  },
]

export const researchHighlights = [
  {
    title: '健康人群洞察',
    category: '患者',
    subtitle: '患者 / 家庭 / 健康管理',
    items: [
      { title: '血糖管理用户访谈记录', slug: 'health-user-behavior' },
      { title: '血压管理用户访谈记录', slug: 'family-health-collaboration' },
      { title: '慢病记录真实盘点', slug: 'health-user-behavior' },
    ],
    href: '/research?tab=患者',
    accent: 'rose',
  },
  {
    title: '医生人群洞察',
    category: '医生',
    subtitle: '问诊医生 / 护士',
    items: [
      { title: '在线问诊场景重点分析', slug: 'doctor-workbench-efficiency' },
      { title: '科研辅助场景需求分析', slug: 'doctor-workbench-efficiency' },
      { title: '医生工作台效率调研', slug: 'doctor-workbench-efficiency' },
    ],
    href: '/research?tab=医生',
    accent: 'pink',
  },
  {
    title: '买药人群洞察',
    category: '买药',
    subtitle: '买药用户 / 慢病购药 / 会员服务',
    items: [
      { title: 'B2P 用药决策体验探索', slug: 'chronic-medicine-repurchase' },
      { title: '自营购药场景体验探索', slug: 'chronic-medicine-repurchase' },
      { title: '系列决策优化问题复盘', slug: 'chronic-medicine-repurchase' },
    ],
    href: '/research?tab=买药',
    accent: 'cyan',
  },
  {
    title: '体检人群洞察',
    category: '体验',
    subtitle: '体检 / 报告 / 健康管理',
    items: [
      { title: '体检预约体验复盘', slug: 'medical-report-actionable' },
      { title: '体检报告阅读体验', slug: 'medical-report-actionable' },
      { title: '健康档案用户访谈', slug: 'ai-assistant-touchpoint' },
    ],
    href: '/research?tab=体验',
    accent: 'orange',
  },
]
