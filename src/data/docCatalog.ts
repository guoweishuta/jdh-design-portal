import type { DocNavGroup, DocScope } from '../components/DocShell'

export const guidelineScopes: DocScope[] = [
  { label: 'B端 | AI', description: '企业后台与 AI 规范' },
  { label: 'C端 | 用户体验', description: '患者、家庭与公众场景' },
  { label: 'D端 | 医生工作台', description: '医生、护士与科室团队' },
  { label: 'H端 | 健康服务', description: '院端管理与健康服务' },
]

export const componentScopes: DocScope[] = [
  { label: 'JDH | 组件库', description: '可代码化组件与京东文档占位' },
  { label: 'C端 | 移动组件', description: '面向患者与用户侧的移动组件' },
  { label: 'AI | 对话组件', description: 'AI 会话、服务卡片与内容呈现' },
  { label: '业务 | 场景组件', description: '健康业务场景组件与复用模块' },
]

export const guidelineNavGroups: DocNavGroup[] = [
  {
    title: '如何使用',
    items: [
      { label: '组件总览', href: '#overview' },
      { label: '设计资源', href: '#resources' },
    ],
  },
  {
    title: '基础规范',
    items: [
      { label: '颜色', href: '#color', active: true },
      { label: '排版', href: '#typography' },
      { label: 'Icon', href: '#icon' },
      { label: 'IP 形象', href: '#ip' },
    ],
  },
  {
    title: 'AI 规范',
    items: [
      { label: '框架范式', href: '#ai-pattern' },
      { label: '全局样式', href: '#ai-style' },
      { label: '对话组件', href: '#ai-dialog' },
      { label: '触点系统', href: '#ai-touchpoint' },
    ],
  },
]

export const componentNavGroups: DocNavGroup[] = [
  {
    title: '可代码化组件',
    items: [
      { label: 'TabBar 底部导航栏', href: '#tabbar', active: true },
      { label: 'ImageViewer 图片查看器', href: '#image-viewer' },
    ],
  },
  {
    title: '规范占位组件',
    items: [
      { label: 'Button 按钮', href: 'https://laputa.jd.com/jdhdesign/components/button', external: true },
      { label: 'NavBar 导航栏', href: 'https://laputa.jd.com/jdhdesign/components/nav-bar', external: true },
      { label: 'Card 卡片', href: 'https://laputa.jd.com/jdhdesign/components/card', external: true },
      { label: 'Input 输入框', href: 'https://laputa.jd.com/jdhdesign/components/input', external: true },
    ],
  },
  {
    title: 'AI 对话',
    items: [
      { label: 'ServiceCard 服务卡片', href: 'https://laputa.jd.com/jdhdesign/components/service-card', external: true },
      { label: 'AIMarkdown', href: 'https://laputa.jd.com/jdhdesign/components/ai-markdown', external: true },
      { label: 'Citation 引用文献', href: 'https://laputa.jd.com/jdhdesign/components/citation', external: true },
    ],
  },
]

export const guidelineDocCards = [
  {
    id: 'color',
    title: '颜色',
    description: '品牌主色、中性色、语义色与 AI 场景色的使用规则。',
    href: 'https://dongdesign.jd.com/vue/zh-CN/bai/designIframe.html#pid=qKsRWj1bAaHJGREKN3Zd',
    status: '京东文档',
  },
  {
    id: 'typography',
    title: '排版',
    description: '字号、字重、行高、信息密度与多端文本层级规范。',
    href: 'https://dongdesign.jd.com/vue/zh-CN/bai/designIframe.html#pid=qKsRWj1bAaHJGREKN3Zd',
    status: '京东文档',
  },
  {
    id: 'icon',
    title: 'Icon',
    description: '图标风格、尺寸、描边、状态与业务语义的一致性规则。',
    href: 'https://dongdesign.jd.com/vue/zh-CN/bai/designIframe.html#pid=qKsRWj1bAaHJGREKN3Zd',
    status: '京东文档',
  },
  {
    id: 'ip',
    title: 'IP 形象',
    description: '医疗健康场景下的品牌 IP、插画资产与情绪表达边界。',
    href: 'https://dongdesign.jd.com/vue/zh-CN/bai/designIframe.html#pid=qKsRWj1bAaHJGREKN3Zd',
    status: '京东文档',
  },
]

export const componentCatalogCards = [
  {
    id: 'tabbar',
    title: 'TabBar 底部导航栏',
    description: '已经本地代码化，可直接预览普通、红点与数字角标状态。',
    href: '#tabbar',
    mode: 'live',
  },
  {
    id: 'image-viewer',
    title: 'ImageViewer 图片查看器',
    description: '从 Laputa 文档抽取结构，支持单图、多图与缩略图预览。',
    href: '#image-viewer',
    mode: 'live',
  },
  {
    id: 'button',
    title: 'Button 按钮',
    description: '暂不做本地效果，先以京东文档作为权威入口。',
    href: 'https://laputa.jd.com/jdhdesign/components/button',
    mode: 'docs',
  },
  {
    id: 'card',
    title: 'Card 卡片',
    description: '暂不做本地效果，后续按优先级接入代码化预览。',
    href: 'https://laputa.jd.com/jdhdesign/components/card',
    mode: 'docs',
  },
]
