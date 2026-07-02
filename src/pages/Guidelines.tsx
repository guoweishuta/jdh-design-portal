import { ArrowUpRight, ExternalLink, FileText, PanelLeft } from 'lucide-react'
import { DocShell } from '../components/DocShell'
import { guidelineDocCards, guidelineNavGroups, guidelineScopes } from '../data/docCatalog'

const dongDocsUrl = 'https://dongdesign.jd.com/vue/zh-CN/bai/designIframe.html#pid=qKsRWj1bAaHJGREKN3Zd'

export function Guidelines() {
  return (
    <DocShell
      activeScope="B端 | AI"
      navGroups={guidelineNavGroups}
      primaryAction={{ href: dongDocsUrl, label: '打开京东文档' }}
      scopes={guidelineScopes}
    >
      <div className="guidelines-doc-canvas doc-canvas-wide" id="doc-body">
        <article className="guidelines-doc-article doc-article-wide">
          <section className="guidelines-doc-intro" id="overview">
            <p className="eyebrow">Design System / JD Docs</p>
            <h1>设计规范</h1>
            <p>
              这里承接大的设计规则：颜色、排版、Icon、IP 形象与 AI 场景规范。当前以京东文档作为权威来源，页面侧重提供清晰的目录、状态与外链入口。
            </p>
            <div className="guidelines-doc-actions">
              <a href={dongDocsUrl} rel="noreferrer" target="_blank">
                查看原始文档 <ArrowUpRight size={16} />
              </a>
              <span>
                <PanelLeft size={15} /> iframe 嵌入预留
              </span>
            </div>
          </section>

          <section className="doc-link-section" id="resources">
            <div className="doc-section-heading">
              <p className="eyebrow">Specification Sources</p>
              <h2>规范文档入口</h2>
              <p>先统一信息架构与跳转关系，后续可以逐条替换为内嵌 iframe 或同步后的本地正文。</p>
            </div>
            <div className="doc-link-grid">
              {guidelineDocCards.map((card) => (
                <a className="doc-link-card" href={card.href} id={card.id} key={card.id} rel="noreferrer" target="_blank">
                  <span className="doc-link-icon">
                    <FileText size={22} />
                  </span>
                  <strong>{card.title}</strong>
                  <p>{card.description}</p>
                  <span className="doc-link-meta">
                    {card.status} <ExternalLink size={14} />
                  </span>
                </a>
              ))}
            </div>
          </section>

          <section className="doc-iframe-placeholder" id="ai-pattern">
            <div>
              <p className="eyebrow">Iframe Slot</p>
              <h2>京东文档嵌入位</h2>
              <p>后续确认权限与文档地址后，这里可以直接嵌入 Joyspace/DongDesign 文档；当前先保留统一视觉和操作入口。</p>
            </div>
            <a href={dongDocsUrl} rel="noreferrer" target="_blank">
              打开文档 <ArrowUpRight size={16} />
            </a>
          </section>
        </article>
      </div>
    </DocShell>
  )
}
