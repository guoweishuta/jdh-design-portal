export const componentGroups = [
  {
    title: '通用',
    items: [
      { name: 'Button', label: '按钮', href: '/jdhdesign/components/button' },
    ],
  },
  {
    title: '导航',
    items: [
      { name: 'NavBar', label: '导航栏', href: '/jdhdesign/components/nav-bar' },
      { name: 'Tab', label: '标签页', href: '/jdhdesign/components/tab' },
      { name: 'TabBar', label: '底部导航栏', href: '/jdhdesign/components/tab-bar', active: true },
    ],
  },
  {
    title: '信息展示',
    items: [
      { name: 'Badge', label: '角标', href: '/jdhdesign/components/badge' },
      { name: 'Card', label: '卡片', href: '/jdhdesign/components/card' },
      { name: 'Divider', label: '分割线', href: '/jdhdesign/components/divider' },
      { name: 'Ellipsis', label: '文本省略', href: '/jdhdesign/components/ellipsis' },
      { name: 'Empty', label: '空状态', href: '/jdhdesign/components/empty' },
      { name: 'FloatingBubble', label: '悬浮组件', href: '/jdhdesign/components/floating-bubble' },
      { name: 'ImageViewer', label: '图片查看器', href: '/jdhdesign/components/image-viewer' },
      { name: 'InfiniteScroll', label: '无限滚动', href: '/jdhdesign/components/infinite-scroll' },
      { name: 'NoticeBar', label: '通告栏', href: '/jdhdesign/components/notice-bar' },
      { name: 'Price', label: '价格', href: '/jdhdesign/components/price' },
      { name: 'ProgressBar', label: '进度条', href: '/jdhdesign/components/progress-bar' },
      { name: 'Steps', label: '步骤条', href: '/jdhdesign/components/step' },
      { name: 'Swiper', label: '走马灯', href: '/jdhdesign/components/swiper' },
      { name: 'Tag', label: '标签', href: '/jdhdesign/components/tag' },
    ],
  },
  {
    title: '信息录入',
    items: [
      { name: 'Checkbox', label: '复选框', href: '/jdhdesign/components/checkbox' },
      { name: 'ChoiceCard', label: '选择卡片', href: '/jdhdesign/components/choice-card' },
      { name: 'ChoiceGroup', label: '选择组', href: '/jdhdesign/components/choice-group' },
      { name: 'DatePicker', label: '时间选择器', href: '/jdhdesign/components/date-picker' },
      { name: 'FilterTreeSelect', label: '筛选选择器', href: '/jdhdesign/components/filter-tree-select' },
      { name: 'Form', label: '表单', href: '/jdhdesign/components/form' },
      { name: 'ImageUploader', label: '图片上传', href: '/jdhdesign/components/image-uploader' },
      { name: 'Input', label: '输入框', href: '/jdhdesign/components/input' },
      { name: 'Radio', label: '单选框', href: '/jdhdesign/components/radio' },
      { name: 'Rate', label: '评分', href: '/jdhdesign/components/rate' },
      { name: 'SearchBar', label: '搜索框', href: '/jdhdesign/components/search-bar' },
      { name: 'Switch', label: '开关', href: '/jdhdesign/components/switch' },
      { name: 'TextArea', label: '文本框', href: '/jdhdesign/components/text-area' },
    ],
  },
  {
    title: '反馈',
    items: [
      { name: 'Calendar', label: '日历', href: '/jdhdesign/components/calendar' },
      { name: 'Dialog', label: '对话框', href: '/jdhdesign/components/dialog' },
      { name: 'FloatMenu', label: '浮层菜单', href: '/jdhdesign/components/float-menu' },
      { name: 'Loading', label: '加载', href: '/jdhdesign/components/loading' },
      { name: 'Popover', label: '气泡', href: '/jdhdesign/components/popover' },
      { name: 'Popup', label: '半弹层', href: '/jdhdesign/components/popup' },
      { name: 'PullToRefresh', label: '下拉刷新', href: '/jdhdesign/components/pull-to-refresh' },
      { name: 'SharePanel', label: '分享面板', href: '/jdhdesign/components/share-panel' },
      { name: 'Toast', label: '轻提示', href: '/jdhdesign/components/toast' },
    ],
  },
  {
    title: 'AI 对话',
    items: [
      { name: 'GuessYouAsk', label: '猜你想问', href: '/jdhdesign/components/guess-you-ask' },
      { name: 'AIHistoryDrawer', label: '历史会话', href: '/jdhdesign/components/ai-history-drawer' },
      { name: 'ServiceCard', label: '服务卡片', href: '/jdhdesign/components/service-card' },
      { name: 'AIMarkdown', label: 'Markdown', href: '/jdhdesign/components/ai-markdown' },
      { name: 'Citation', label: '引用文献', href: '/jdhdesign/components/citation' },
      { name: 'PrescriptionCard', label: '开方买药卡', href: '/jdhdesign/components/prescription-card' },
      { name: 'PayCard', label: '支付卡', href: '/jdhdesign/components/pay-card' },
    ],
  },
]

export const tabBarSpecs = [
  '页面底部的一级导航，用于切换整页内容。',
  '建议配置 2 到 5 个子项，避免单项过窄。',
  '组件高度按 92px 设计，包含顶部、内容区与底部间距。',
  '图标建议 48×48px，标题建议控制在约 4 个汉字以内。',
  '支持红点和数字角标，角标能力基于 JDHBadge。',
  '业务页可固定在屏幕底部；文档预览建议关闭固定定位。',
]

export const tabBarExamples = [
  { title: '普通布局', type: 'normal' },
  { title: '带红点角标', type: 'dot' },
  { title: '带数字角标', type: 'number' },
]

export const tabBarApiTables = [
  {
    title: 'JDHTabBar',
    columns: ['属性', '说明', '类型', '默认值'],
    rows: [
      ['items', 'TabBar 子项配置数组', 'JDHTabBarItem[]', '[]'],
      ['activeKey', '当前激活的 key，受控用法', 'string | null', '-'],
      ['defaultActiveKey', '默认激活 key，非受控用法', 'string | null', '-'],
      ['onChange', '切换子项时触发', '(key: string) => void', '-'],
      ['safeArea', '是否启用底部安全区适配', 'boolean', 'true'],
      ['isFixed', '是否固定在屏幕底部', 'boolean', 'true'],
      ['className', '外层容器自定义类名', 'string', '-'],
      ['style', '透传内部 TabBar 的内联样式', 'React.CSSProperties', '-'],
    ],
  },
  {
    title: 'JDHTabBarItem',
    columns: ['属性', '说明', '类型'],
    rows: [
      ['key', '子项唯一标识', 'string'],
      ['icon', '图标，可根据 active 返回不同状态', 'ReactNode | ((active: boolean) => ReactNode)'],
      ['title', '标题文字，超出时省略', 'string'],
      ['badge', '角标配置', 'JDHTabBarBadgeConfig'],
      ['onClick', '点击子项时的额外回调', '() => void'],
    ],
  },
  {
    title: 'JDHTabBarBadgeConfig',
    columns: ['属性', '说明', '类型', '默认值'],
    rows: [
      ['variant', '角标类型', "'dot' | 'number'", '-'],
      ['content', '数字角标数值', 'number', '-'],
      ['max', '数字上限，超过展示 max+', 'number', '99'],
    ],
  },
]

export const tabBarUsageNotes = [
  '需要与路由或全局状态同步时，使用 activeKey 与 onChange。',
  '只需要初始化选中项时，使用 defaultActiveKey。',
  '文档或嵌入式场景建议设置 isFixed={false}，避免遮挡其他内容。',
  '数字角标默认上限为 99，超过后展示为 99+。',
]

export const imageViewerImages = [
  'https://storage.360buyimg.com/jdhhealth-public/laputa/aeddd7c8-f155-4b5f-bf21-344b1cc30592.png',
  'https://storage.360buyimg.com/jdhhealth-public/laputa/0f19b40c-45cf-41eb-812d-ab70e11933e7.png',
  'https://storage.360buyimg.com/jdhhealth-public/laputa/cbdd4a3a-5db0-47e5-842c-146d2132997c.png',
  'https://storage.360buyimg.com/jdhhealth-public/laputa/81c18e9e-c715-4bee-88af-1da04f0885e9.png',
]

export const imageViewerSpecs = [
  '全屏预览图片列表，支持单图与多图。',
  '支持左右切换、页码指示器与关闭回调。',
  '支持缩略图列表模式，适合病历、报告、处方等图片资产。',
  '源站基于 antd-mobile ImageViewer 封装，这里先实现视觉与交互验证版。',
]

export const imageViewerApiTables = [
  {
    title: 'JDHImageViewer',
    columns: ['属性', '说明', '类型', '默认值'],
    rows: [
      ['images', '图片列表，支持字符串数组或 ImageItem 数组', '(string | ImageItem)[]', '-'],
      ['visible', '是否显示查看器', 'boolean', '-'],
      ['onClose', '关闭时的回调', '() => void', '-'],
      ['defaultIndex', '默认展示的图片索引', 'number', '0'],
      ['hasIndicator', '是否显示页码指示器', 'boolean', 'true'],
      ['maxZoom', '最大缩放倍数', 'number', '3'],
    ],
  },
  {
    title: 'JDHImageViewerThumbnail',
    columns: ['属性', '说明', '类型', '默认值'],
    rows: [
      ['images', '图片列表', '(string | ImageItem)[]', '-'],
      ['thumbnailWidth', '缩略图宽度', 'number', '160'],
      ['thumbnailHeight', '缩略图高度', 'number', '160'],
      ['hasIndicator', '是否显示页码指示器', 'boolean', 'true'],
      ['maxZoom', '最大缩放倍数', 'number', '3'],
    ],
  },
]
