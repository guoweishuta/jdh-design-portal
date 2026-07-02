import { useMemo, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { featuredResearch, researchArticles, researchTabs } from '../data/research'

const illustrationLabels: Record<string, { mark: string; title: string; meta: string }> = {
  overview: { mark: 'AI', title: '医疗健康体验地图', meta: 'Patient · Doctor · Report' },
  'health-user-behavior': { mark: '曲线', title: '健康记录行为', meta: '血糖 · 血压 · 睡眠' },
  'doctor-workbench-efficiency': { mark: '医嘱', title: '医生工作台', meta: '任务 · 风险 · 上下文' },
  'chronic-medicine-repurchase': { mark: '药盒', title: '慢病购药路径', meta: '处方 · 库存 · 复购' },
  'medical-report-actionable': { mark: '报告', title: '体检指标解读', meta: '异常 · 原因 · 建议' },
  'family-health-collaboration': { mark: '家庭', title: '照护协作', meta: '提醒 · 权限 · 同步' },
  'ai-assistant-touchpoint': { mark: 'AI', title: '智能触点判断', meta: '时机 · 收益 · 退出' },
}

function ResearchIllustration({ type }: { type: string }) {
  const label = illustrationLabels[type] ?? illustrationLabels.overview

  return (
    <div className={`research-illustration ${type}`} aria-hidden="true">
      <div className="research-illustration-label">
        <b>{label.mark}</b>
        <strong>{label.title}</strong>
        <small>{label.meta}</small>
      </div>
      <span className="research-illustration-panel panel-a" />
      <span className="research-illustration-panel panel-b" />
      <span className="research-illustration-panel panel-c" />
      <span className="research-illustration-orb orb-a" />
      <span className="research-illustration-orb orb-b" />
      <span className="research-illustration-line" />
    </div>
  )
}

export function Research() {
  const initialTab = new URLSearchParams(window.location.search).get('tab')
  const [activeTab, setActiveTab] = useState(initialTab && researchTabs.includes(initialTab) ? initialTab : '全部')
  const filteredArticles = useMemo(
    () => (activeTab === '全部' ? researchArticles : researchArticles.filter((article) => article.category === activeTab)),
    [activeTab],
  )

  const changeTab = (tab: string) => {
    setActiveTab(tab)
    const url = tab === '全部' ? '/research' : `/research?tab=${encodeURIComponent(tab)}`
    window.history.replaceState(null, '', url)
  }

  return (
    <main className="research-page">
      <section className="research-featured">
        <div className="research-featured-media" aria-hidden="true">
          <ResearchIllustration type="overview" />
        </div>
        <div className="research-featured-content">
          <span className="research-category-line">{featuredResearch.category}</span>
          <h1>{featuredResearch.title}</h1>
          <p>{featuredResearch.description}</p>
          <div className="research-meta-row">
            <span>{featuredResearch.date}</span>
            <i>·</i>
            <span>{featuredResearch.readTime}</span>
            <a href={`/research/${featuredResearch.slug}`}>
              继续阅读 <ArrowRight size={18} />
            </a>
          </div>
        </div>
      </section>

      <section className="research-blog-section" aria-label="洞察文章列表">
        <div className="research-tabs" role="tablist" aria-label="洞察分类">
          {researchTabs.map((tab) => (
            <button
              aria-selected={activeTab === tab}
              className={activeTab === tab ? 'active' : undefined}
              key={tab}
              onClick={() => changeTab(tab)}
              role="tab"
              type="button"
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="research-blog-grid">
          {filteredArticles.map((article) => (
            <article className="research-blog-card" key={article.title}>
              <div className={`research-blog-cover ${article.accent}`}>
                <ResearchIllustration type={article.slug} />
              </div>
              <div className="research-blog-body">
                <span className="research-category-line">{article.category}</span>
                <h2>{article.title}</h2>
                <p>{article.description}</p>
                <div className="research-card-footer">
                  <span>{article.date}</span>
                  <span>{article.readTime}</span>
                  <a href={`/research/${article.slug}`}>
                    阅读 <ArrowRight size={17} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  )
}
