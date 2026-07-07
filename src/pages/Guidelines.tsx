import { useEffect, useMemo, useState } from 'react'
import { ArrowUpRight, Layers3 } from 'lucide-react'
import { DocShell } from '../components/DocShell'
import { guidelineScopes } from '../data/docCatalog'
import guidelineResources from '../data/guidelineResources.json'

type GuidelineResource = {
  id: string
  category: string
  subcategory: string
  name: string
  status: string
  href: string
  sourceTitle: string
}

type GuidelineGroup = {
  category: string
  items: GuidelineResource[]
  subgroups: {
    label: string
    items: GuidelineResource[]
  }[]
}

const resources = guidelineResources as GuidelineResource[]

function normalizeStatus(status: string) {
  if (status.includes('完成')) return '完成'
  if (status.includes('建设')) return '建设中'
  return status || '未标记'
}

function statusClass(item: GuidelineResource) {
  const status = normalizeStatus(item.status)
  if (status === '完成') return 'is-coded'
  if (status === '建设中') return 'is-building'
  return 'is-pending'
}

function groupResources(items: GuidelineResource[]): GuidelineGroup[] {
  const categoryMap = new Map<string, GuidelineResource[]>()

  items.forEach((item) => {
    const list = categoryMap.get(item.category) ?? []
    list.push(item)
    categoryMap.set(item.category, list)
  })

  return Array.from(categoryMap, ([category, categoryItems]) => {
    const subMap = new Map<string, GuidelineResource[]>()

    categoryItems.forEach((item) => {
      const label = item.subcategory && item.subcategory !== '无' ? item.subcategory : '规范文档'
      const list = subMap.get(label) ?? []
      list.push(item)
      subMap.set(label, list)
    })

    return {
      category,
      items: categoryItems,
      subgroups: Array.from(subMap, ([label, subgroupItems]) => ({ label, items: subgroupItems })),
    }
  })
}

function guidelineHash(id: string) {
  return `guideline-resource-${id}`
}

function makeNavGroups(groups: GuidelineGroup[], activeId: string) {
  return groups.map((group) => ({
    title: group.category,
    items: group.items.map((item) => ({
      label: item.subcategory && item.subcategory !== '无' ? item.subcategory : item.category,
      href: `#${guidelineHash(item.id)}`,
      active: item.id === activeId,
    })),
  }))
}

function GuidelinePreview({ item }: { item: GuidelineResource }) {
  const displayStatus = normalizeStatus(item.status)
  const displayTitle = item.subcategory && item.subcategory !== '无' ? item.name : item.category

  if (item.href) {
    return (
      <aside className="guideline-resource-preview is-guideline-document-preview" id={guidelineHash(item.id)} aria-label="设计规范文档预览">
        <div className="guideline-document-panel">
          <div className="guideline-document-toolbar">
            <span>{item.sourceTitle || displayTitle}</span>
            <a href={item.href} rel="noreferrer" target="_blank">
              查看原链接 <ArrowUpRight size={14} />
            </a>
          </div>
          <div className="guideline-iframe-shell" data-document-title={item.sourceTitle || displayTitle}>
            <iframe
              title={item.sourceTitle || displayTitle}
              src={item.href}
              referrerPolicy="no-referrer-when-downgrade"
              allow="storage-access; clipboard-read; clipboard-write; fullscreen"
            />
          </div>
        </div>
      </aside>
    )
  }

  return (
    <aside className="guideline-resource-preview" id={guidelineHash(item.id)} aria-label="设计规范内容预览">
      <div className="guideline-preview-head">
        <div>
          <p>{item.category} / {item.subcategory && item.subcategory !== '无' ? item.subcategory : '规范文档'}</p>
          <h1>{displayTitle}</h1>
          {item.sourceTitle ? <span>{item.sourceTitle}</span> : null}
        </div>
        <span className={`resource-status ${statusClass(item)}`}>{displayStatus}</span>
      </div>

      <div className="guideline-empty-preview">
        <Layers3 size={30} />
        <h2>{displayTitle}正在建设中</h2>
        <p>源表格中这一项还没有配置文档链接，当前先保留目录入口和状态；后续补齐链接后会直接在右侧透传对应文档。</p>
      </div>
    </aside>
  )
}

export function Guidelines() {
  const [activeId, setActiveId] = useState(resources[0]?.id ?? '')
  const groups = useMemo(() => groupResources(resources), [])

  useEffect(() => {
    const syncActiveFromHash = () => {
      const hash = window.location.hash.replace('#', '')
      const guidelineId = hash.startsWith('guideline-resource-') ? hash.replace('guideline-resource-', '') : ''
      const directItem = resources.find((item) => item.id === guidelineId)

      if (directItem) {
        setActiveId(directItem.id)
        return
      }
    }

    syncActiveFromHash()
    window.addEventListener('hashchange', syncActiveFromHash)

    return () => window.removeEventListener('hashchange', syncActiveFromHash)
  }, [])

  useEffect(() => {
    const scrollFrame = window.requestAnimationFrame(() => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      document.querySelector('.guidelines-doc-workspace')?.scrollTo({ top: 0, left: 0, behavior: 'auto' })
    })

    return () => window.cancelAnimationFrame(scrollFrame)
  }, [activeId])

  const navGroups = useMemo(() => makeNavGroups(groups, activeId), [activeId, groups])
  const activeItem = resources.find((item) => item.id === activeId) ?? resources[0]

  return (
    <DocShell
      activeScope="B端 | AI"
      navGroups={navGroups}
      scopes={guidelineScopes}
    >
      <div className="guidelines-doc-canvas doc-canvas-wide guideline-resource-canvas" id="doc-body">
        <article className="guidelines-doc-article doc-article-wide guideline-resource-article">
          <section className="guideline-resource-board">
            {activeItem ? <GuidelinePreview item={activeItem} key={activeItem.id} /> : null}
          </section>
        </article>
      </div>
    </DocShell>
  )
}
