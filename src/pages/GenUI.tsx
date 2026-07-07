import { BookOpen, Boxes, Component, Download, FileStack, ShieldCheck, Sparkles, WandSparkles } from 'lucide-react'
import { genUIFaqs, genUIIntro, genUIStats } from '../data/genui'

const genStatIcons = {
  components: Component,
  pages: FileStack,
  skill: WandSparkles,
  assets: Boxes,
  research: Sparkles,
  quality: ShieldCheck,
}

const workflowPanels = [
  {
    step: 1,
    title: '您的提示',
    tone: 'blue',
    body: (
      <div className="workflow-prompt">
        为 <strong>健康管理后台创建一个数据看板。风格清晰可信，包含指标卡、趋势图和随访任务。</strong>
      </div>
    ),
  },
  {
    step: 2,
    title: '人工智能推理',
    tone: 'purple',
    body: (
      <div className="workflow-note">
        <div className="workflow-chip-row">
          <span>产品：健康管理</span>
          <span>场景：数据看板</span>
          <span>页面：运营后台</span>
          <span>CTA：查看详情</span>
        </div>
        <p>→ 搜索关键词：医疗、数据、趋势、任务、图表、用户体验规则......</p>
      </div>
    ),
  },
  {
    step: 3,
    title: '搜索设计数据库',
    tone: 'orange',
    body: (
      <div className="workflow-data-grid">
        <div>
          <span>产品</span>
          <strong>健康科技应用</strong>
        </div>
        <div>
          <span>风格</span>
          <strong>清晰 / 可信</strong>
        </div>
        <div>
          <span>排版</span>
          <strong>Inter + 中文黑体</strong>
        </div>
        <div>
          <span>图表</span>
          <strong>趋势 + 对比 + 分布</strong>
        </div>
        <div>
          <span>用户体验规则</span>
          <strong>降低认知负担</strong>
        </div>
        <div>
          <span>颜色</span>
          <i className="workflow-swatches" aria-hidden="true">
            <b />
            <b />
            <b />
            <b />
            <b />
          </i>
        </div>
      </div>
    ),
  },
  {
    step: 4,
    title: '生成 UI 方案',
    tone: 'green',
    body: (
      <div className="workflow-note">
        <div className="workflow-chip-row">
          <span>布局：仪表盘</span>
          <span>组件：指标卡</span>
          <span>图表：折线 + 柱状</span>
          <span>状态：加载 / 空态</span>
        </div>
        <p>→ 输出符合 JDH Design 规范的页面结构、组件层级和内容组织。</p>
      </div>
    ),
  },
  {
    step: 5,
    title: '质量检查',
    tone: 'cyan',
    body: (
      <div className="workflow-check-grid">
        <span>✓ 信息层级清晰</span>
        <span>✓ 颜色对比可读</span>
        <span>✓ 组件间距统一</span>
        <span>✓ 交互状态完整</span>
      </div>
    ),
  },
  {
    step: 6,
    title: '可交付结果',
    tone: 'dark',
    body: (
      <div className="workflow-note">
        <div className="workflow-chip-row">
          <span>React 页面</span>
          <span>设计说明</span>
          <span>组件清单</span>
          <span>可继续迭代</span>
        </div>
        <p>→ 得到可预览、可复用、可交给设计或前端继续完善的业务界面。</p>
      </div>
    ),
  },
]

export function GenUI() {
  return (
    <>
      <section className="home-shell gen-ui-block gen-ui-page-hero gen-ui-intro-mapped">
        <div className="gen-ui-intro-layout">
          <div className="center-heading gen-ui-heading gen-ui-intro-copy">
            <span className="gen-ui-kicker">{genUIIntro.kicker}</span>
            <h2>
              <span>{genUIIntro.titlePrefix}</span>
              <strong>{genUIIntro.titleStrong}</strong>
            </h2>
            <p className="gen-ui-subtitle">{genUIIntro.subtitle}</p>
            <p>{genUIIntro.description}</p>
            <div className="actions-row gen-ui-actions">
              <a className="button primary" href={genUIIntro.downloadUrl} rel="noreferrer" target="_blank">
                <Download size={17} /> 立即下载
              </a>
              <a className="button secondary" href={genUIIntro.manualUrl} rel="noreferrer" target="_blank">
                <BookOpen size={17} /> 使用手册
              </a>
            </div>
          </div>
          <div className="gen-ui-intro-visual" aria-hidden="true">
            <div className="gen-ui-orbit one" />
            <div className="gen-ui-orbit two" />
            <div className="gen-ui-visual-card main">
              <span>Prompt</span>
              <strong>自然语言生成页面</strong>
              <i />
            </div>
            <div className="gen-ui-visual-card sub">
              <span>JDH Design</span>
              <strong>规范校准 · 组件匹配</strong>
            </div>
            <div className="gen-ui-visual-card mini">
              <Sparkles size={18} /> Ready to build
            </div>
          </div>
        </div>
        <div className="stats-grid compact-stats gen-ui-stats">
          {genUIStats.map((stat) => {
            const Icon = genStatIcons[stat.icon as keyof typeof genStatIcons]
            return (
              <article className={stat.meta ? 'card stat-card is-upcoming' : 'card stat-card'} key={stat.label}>
                <Icon size={26} />
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
                {'meta' in stat && stat.meta ? <em>{stat.meta}</em> : null}
              </article>
            )
          })}
        </div>
      </section>

      <section className="gen-workflow-section" id="workflow">
        <div className="container">
          <div className="gen-workflow-heading">
            <h2>
              <span>工作</span>原理
            </h2>
            <p>只需 6 个智能步骤，即可从提示信息构建到可用于生产的 UI。</p>
          </div>
          <div className="gen-workflow-list">
            {workflowPanels.map((item, index) => (
              <div className="gen-workflow-node" key={item.step}>
                <article className="gen-workflow-card">
                  <div className="gen-workflow-title">
                    <span className={`gen-workflow-step ${item.tone}`}>{item.step}</span>
                    <h3>{item.title}</h3>
                  </div>
                  {item.body}
                </article>
                {index < workflowPanels.length - 1 ? <span className="gen-workflow-arrow">↓</span> : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="gen-faq-section" id="faq">
        <div className="container">
          <h2>常见问题</h2>
          <div className="faq-list gen-faq-list">
            {genUIFaqs.map((faq, index) => (
              <details className="gen-faq-item" key={faq.question} open={index === 0}>
                <summary>
                  <span className="gen-faq-index">{String(index + 1).padStart(2, '0')}</span>
                  <strong>{faq.question}</strong>
                  <i aria-hidden="true">+</i>
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
