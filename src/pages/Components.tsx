import { useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Badge,
  BookOpen,
  Code2,
  ExternalLink,
  HeartPulse,
  Home,
  Image,
  Maximize2,
  ShoppingBag,
  User,
  X,
} from 'lucide-react'
import { DocShell } from '../components/DocShell'
import { componentCatalogCards, componentNavGroups, componentScopes } from '../data/docCatalog'
import {
  imageViewerApiTables,
  imageViewerImages,
  imageViewerSpecs,
  tabBarApiTables,
  tabBarExamples,
  tabBarSpecs,
  tabBarUsageNotes,
} from '../data/components'

const sourceUrl = 'https://laputa.jd.com/jdhdesign/components/image-viewer'

const demoTabs = [
  { key: 'home', title: '首页', icon: Home },
  { key: 'mall', title: '商城', icon: ShoppingBag },
  { key: 'health', title: '健康', icon: HeartPulse },
  { key: 'profile', title: '我的', icon: User },
]

function TabBarPreview({ type }: { type: string }) {
  const [activeKey, setActiveKey] = useState('home')
  const tabs = type === 'dot' ? demoTabs.slice(0, 2) : type === 'number' ? demoTabs.slice(0, 3) : demoTabs

  return (
    <div className="component-demo-phone">
      <div className="phone-content">
        <div className="phone-search">搜索健康服务</div>
        <div className="phone-panel">
          <BookOpen size={22} />
          <span>页面内容区</span>
        </div>
      </div>
      <div className="jdh-tabbar-preview">
        {tabs.map((tab, index) => {
          const Icon = tab.icon
          const active = tab.key === activeKey
          return (
            <button className={active ? 'active' : undefined} key={tab.key} onClick={() => setActiveKey(tab.key)} type="button">
              <span className="tabbar-icon-wrap">
                <Icon size={24} strokeWidth={active ? 2.4 : 1.9} />
                {type === 'dot' && index === 1 ? <i className="badge-dot" /> : null}
                {type === 'number' && index > 0 ? <i className="badge-number">{index === 1 ? '5' : '99+'}</i> : null}
              </span>
              <strong>{tab.title}</strong>
            </button>
          )
        })}
      </div>
    </div>
  )
}

function ImageViewerPreview() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const visible = activeIndex !== null
  const currentIndex = activeIndex ?? 0

  const move = (step: number) => {
    setActiveIndex((value) => {
      const index = value ?? 0
      return (index + step + imageViewerImages.length) % imageViewerImages.length
    })
  }

  return (
    <div className="image-viewer-demo">
      <div className="image-viewer-main">
        <button onClick={() => setActiveIndex(0)} type="button">
          <img alt="单张图片预览" src={imageViewerImages[0]} />
          <span>
            <Maximize2 size={15} /> 单张图片预览
          </span>
        </button>
        <button className="image-viewer-trigger" onClick={() => setActiveIndex(0)} type="button">
          预览图片
        </button>
      </div>
      <div className="image-viewer-thumbs">
        {imageViewerImages.map((image, index) => (
          <button key={image} onClick={() => setActiveIndex(index)} type="button">
            <img alt={`缩略图 ${index + 1}`} src={image} />
          </button>
        ))}
      </div>
      {visible ? (
        <div className="image-viewer-overlay" role="dialog" aria-modal="true">
          <button className="image-viewer-close" onClick={() => setActiveIndex(null)} type="button" aria-label="关闭预览">
            <X size={22} />
          </button>
          <button className="image-viewer-arrow prev" onClick={() => move(-1)} type="button" aria-label="上一张">
            <ArrowLeft size={24} />
          </button>
          <img alt={`预览图片 ${currentIndex + 1}`} src={imageViewerImages[currentIndex]} />
          <button className="image-viewer-arrow next" onClick={() => move(1)} type="button" aria-label="下一张">
            <ArrowRight size={24} />
          </button>
          <span className="image-viewer-count">
            {currentIndex + 1} / {imageViewerImages.length}
          </span>
        </div>
      ) : null}
    </div>
  )
}

function ApiTables({ tables }: { tables: typeof tabBarApiTables }) {
  return (
    <>
      {tables.map((table) => (
        <div className="component-api-block" key={table.title}>
          <h3>{table.title}</h3>
          <div className="component-table-wrap">
            <table>
              <thead>
                <tr>
                  {table.columns.map((column) => (
                    <th key={column}>{column}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {table.rows.map((row) => (
                  <tr key={row.join('-')}>
                    {row.map((cell) => (
                      <td key={cell}>{cell}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
    </>
  )
}

export function Components() {
  return (
    <DocShell
      activeScope="JDH | 组件库"
      navGroups={componentNavGroups}
      primaryAction={{ href: sourceUrl, label: '查看源站' }}
      scopes={componentScopes}
    >
      <div className="guidelines-doc-canvas doc-canvas-wide" id="doc-body">
        <article className="component-article doc-article-wide">
          <section className="guidelines-doc-intro" id="overview">
            <p className="eyebrow">Component Library / Mixed Docs</p>
            <h1>组件库</h1>
            <p>
              组件分为两类：已经代码化的组件在本地直接展示效果、代码和 API；暂未代码化的组件先作为占位入口，跳转京东文档承接。
            </p>
          </section>

          <section className="component-catalog-mix">
            {componentCatalogCards.map((card) => (
              <a className="component-catalog-card" href={card.href} key={card.id} rel={card.mode === 'docs' ? 'noreferrer' : undefined} target={card.mode === 'docs' ? '_blank' : undefined}>
                <span className={card.mode === 'live' ? 'component-mode live' : 'component-mode docs'}>
                  {card.mode === 'live' ? '可预览' : '京东文档'}
                </span>
                <strong>{card.title}</strong>
                <p>{card.description}</p>
                <span className="component-catalog-action">
                  {card.mode === 'live' ? '查看效果' : '打开文档'} <ExternalLink size={14} />
                </span>
              </a>
            ))}
          </section>

          <section className="component-section" id="tabbar">
            <p className="component-breadcrumb">组件 / 导航 / TabBar</p>
            <h2>TabBar 底部导航栏</h2>
            <p className="component-lede">位于页面底部，用作全局一级导航，承载整页内容切换。适合 2 到 5 个导航项，支持固定定位、安全区适配与角标展示。</p>
            <section className="component-spec-grid" aria-label="TabBar 组件规格">
              {tabBarSpecs.map((spec) => (
                <div key={spec}>
                  <Badge size={18} />
                  <span>{spec}</span>
                </div>
              ))}
            </section>
            <div className="component-demo-grid">
              {tabBarExamples.map((example) => (
                <article className="component-demo-card" key={example.title}>
                  <h3>{example.title}</h3>
                  <TabBarPreview type={example.type} />
                </article>
              ))}
            </div>
            <div className="component-code-card">
              <div>
                <Code2 size={18} />
                <strong>基础用法</strong>
              </div>
              <pre>{`<JDHTabBar
  isFixed={false}
  items={items}
  activeKey={activeKey}
  onChange={(key) => setActiveKey(key)}
/>`}</pre>
            </div>
            <ApiTables tables={tabBarApiTables} />
            <div className="component-usage-list">
              {tabBarUsageNotes.map((note) => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </section>

          <section className="component-section" id="image-viewer">
            <p className="component-breadcrumb">组件 / 信息展示 / ImageViewer</p>
            <h2>ImageViewer 图片查看器</h2>
            <p className="component-lede">基于 Laputa 的 ImageViewer 文档抽取结构，本地先实现可点击的图片查看器验证版，用于确认组件文档的效果展示方式。</p>
            <section className="component-spec-grid" aria-label="ImageViewer 组件规格">
              {imageViewerSpecs.map((spec) => (
                <div key={spec}>
                  <Image size={18} />
                  <span>{spec}</span>
                </div>
              ))}
            </section>
            <article className="component-demo-card image-viewer-card">
              <h3>代码演示</h3>
              <ImageViewerPreview />
            </article>
            <div className="component-code-card">
              <div>
                <Code2 size={18} />
                <strong>基础用法</strong>
              </div>
              <pre>{`<JDHImageViewer
  images={images}
  visible={visible}
  onClose={() => setVisible(false)}
/>

<JDHImageViewerThumbnail
  images={images}
  thumbnailWidth={80}
  thumbnailHeight={80}
/>`}</pre>
            </div>
            <ApiTables tables={imageViewerApiTables} />
          </section>
        </article>
      </div>
    </DocShell>
  )
}
