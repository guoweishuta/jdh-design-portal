import { useMemo, useState } from 'react'
import { ArrowLeft, ArrowUpRight, ChevronDown, ExternalLink, FileText } from 'lucide-react'
import { allResearchArticles } from '../data/research'

type ResearchDetailProps = {
  slug?: string
}

export function ResearchDetail({ slug }: ResearchDetailProps) {
  const article = allResearchArticles.find((item) => item.slug === slug) ?? allResearchArticles[0]
  const researchTypes = useMemo(() => {
    const categories = allResearchArticles.map((item) => item.category).filter((category) => category !== '指南')
    return ['全部', ...Array.from(new Set(categories)), '医院']
  }, [])
  const [activeType, setActiveType] = useState(article.category === '指南' ? '全部' : article.category)
  const [typeMenuOpen, setTypeMenuOpen] = useState(false)
  const visibleArticles = activeType === '全部' ? allResearchArticles : allResearchArticles.filter((item) => item.category === activeType)

  return (
    <main className="research-detail-page">
      <aside className="research-detail-sidebar" aria-label="用户洞察文章目录">
        <a className="research-detail-back" href="/research">
          <ArrowLeft size={17} /> 返回用户洞察
        </a>
        <div className="research-detail-type-switcher">
          <button
            aria-expanded={typeMenuOpen}
            className="research-detail-type-brand"
            onClick={() => setTypeMenuOpen((value) => !value)}
            type="button"
          >
            <strong>用户洞察</strong>
            <span>|</span>
            <strong>{activeType}</strong>
            <ChevronDown size={16} />
          </button>
          {typeMenuOpen ? (
            <div className="research-detail-type-menu" role="menu">
              {researchTypes.map((type) => {
                const count = type === '全部' ? allResearchArticles.length : allResearchArticles.filter((item) => item.category === type).length
                return (
                  <button
                    className={activeType === type ? 'active' : undefined}
                    key={type}
                    onClick={() => {
                      setActiveType(type)
                      setTypeMenuOpen(false)
                    }}
                    role="menuitem"
                    type="button"
                  >
                    <strong>{type}</strong>
                    <span>{count} 篇文章</span>
                  </button>
                )
              })}
            </div>
          ) : null}
        </div>
        <div className="research-detail-side-head">
          <strong>文章目录</strong>
        </div>
        <nav className="research-detail-title-list">
          {visibleArticles.map((item, index) => (
            <a className={item.slug === article.slug ? 'active' : undefined} href={`/research/${item.slug}`} key={item.slug}>
              <span>{String(index + 1).padStart(2, '0')}</span>
              <strong>{item.title}</strong>
            </a>
          ))}
          {visibleArticles.length === 0 ? (
            <div className="research-detail-empty">
              <strong>暂无{activeType}类文章</strong>
              <span>后续接入京东文档后会在这里展示。</span>
            </div>
          ) : null}
        </nav>
      </aside>

      <section className="research-detail-main">
        <article className="research-detail-article">
          <p className="eyebrow">Research Article / JD Docs</p>
          <h1>{article.title}</h1>
          <p className="research-detail-lede">{article.description}</p>
          <div className="research-detail-meta">
            <span>{article.category}</span>
            <span>{article.date}</span>
            <span>{article.readTime}</span>
          </div>

          <div className="research-doc-panel">
            <div className="research-doc-icon">
              <FileText size={26} />
            </div>
            <div>
              <span>京东文档承接</span>
              <h2>查看完整用户调研文档</h2>
              <p>本页先承接文章标题与门户路径，完整调研内容、案例图片、过程记录与团队沉淀统一跳转到京东文档。</p>
            </div>
            <a href={article.docUrl} rel="noreferrer" target="_blank">
              打开京东文档 <ArrowUpRight size={17} />
            </a>
          </div>

          <section className="research-detail-placeholder">
            <h2>页面承接方式</h2>
            <p>
              当前三级页采用左侧文章标题列表、右侧文档入口的结构。后续如果某篇文章需要本地化展示，可以在这里替换为正文、图片、洞察卡片或 iframe。
            </p>
            <a href={article.docUrl} rel="noreferrer" target="_blank">
              访问源文档 <ExternalLink size={16} />
            </a>
          </section>
        </article>
      </section>
    </main>
  )
}
