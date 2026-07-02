export const guidelineTabs = ['TO-C', 'TO-D', 'TO-H', 'AI 使用规范']

export const guidelineCategories = [
  {
    id: 'to-c',
    title: 'TO-C 规范',
    description: '面向 C 端健康用户场景的视觉与体验规范。',
    status: 'Available',
    links: [
      { title: '健康用户首页规范', description: '信息层级、服务入口、可信表达与运营位规则。' },
      { title: '问诊与购药路径', description: '关键任务路径、风险提示、状态反馈与转化承接。' },
      { title: '报告解读体验', description: '体检、检项、指标解释与异常状态表达。' },
    ],
  },
  {
    id: 'to-d',
    title: 'TO-D 规范',
    description: '面向医生、机构、专业用户场景的设计规范。',
    status: 'Available',
    links: [
      { title: '医生工作台布局', description: '高密度信息、任务优先级与快捷操作组织。' },
      { title: '患者沟通规范', description: '会话、病情信息、处方审核与协作状态规则。' },
      { title: '专业数据呈现', description: '指标、图表、风险标记与可追溯信息表达。' },
    ],
  },
  {
    id: 'to-h',
    title: 'TO-H 规范',
    description: '面向健康服务与医疗场景的规范沉淀。',
    status: 'Coming Soon',
    links: [
      { title: '健康服务包', description: '服务内容、权益表达与履约节奏。' },
      { title: '会员与运营活动', description: '转化组件、优惠表达与健康品牌一致性。' },
    ],
  },
  {
    id: 'ai',
    title: 'AI 使用规范',
    description: 'AI 能力、Agent、生成式设计与协作流程规范。',
    status: 'Building',
    links: [
      { title: 'AI 设计协作流程', description: '从 brief、生成、走查到二次迭代的协作链路。' },
      { title: '生成内容验收清单', description: '一致性、可读性、响应式、可访问性与业务可用性检查。' },
      { title: 'Agent 使用边界', description: '适用任务、不适用场景、外链承接与负责人确认机制。' },
    ],
  },
]
