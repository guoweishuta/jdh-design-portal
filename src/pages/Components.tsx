import { useEffect, useMemo, useState } from 'react'
import { ExternalLink, FileImage } from 'lucide-react'
import { DocShell } from '../components/DocShell'
import { componentScopes } from '../data/docCatalog'
import componentResources from '../data/componentResources.json'

type ComponentResource = {
  id: string
  category: string
  subcategory: string
  name: string
  status: string
  href: string
  fallbackText: string
  fallbackImages: string[]
  fallbackLinks: string[]
}

type ComponentGroup = {
  category: string
  items: ComponentResource[]
  subgroups: {
    label: string
    items: ComponentResource[]
  }[]
}

const resources = componentResources as ComponentResource[]

function normalizeStatus(status: string) {
  if (status.includes('已代码')) return '已代码化'
  if (status.includes('待代码')) return '待代码化'
  if (status.includes('建设')) return '建设中'
  return status || '未标记'
}

function isCoded(item: ComponentResource) {
  return Boolean(item.href) && normalizeStatus(item.status) === '已代码化'
}

function statusClass(item: ComponentResource) {
  const status = normalizeStatus(item.status)
  if (status === '已代码化') return 'is-coded'
  if (status === '待代码化') return 'is-pending'
  return 'is-building'
}

function groupResources(items: ComponentResource[]): ComponentGroup[] {
  const categoryMap = new Map<string, ComponentResource[]>()

  items.forEach((item) => {
    const list = categoryMap.get(item.category) ?? []
    list.push(item)
    categoryMap.set(item.category, list)
  })

  return Array.from(categoryMap, ([category, categoryItems]) => {
    const subMap = new Map<string, ComponentResource[]>()

    categoryItems.forEach((item) => {
      const label = item.subcategory && item.subcategory !== '无' ? item.subcategory : '基础组件'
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

function componentHash(id: string) {
  return `component-resource-${id}`
}

function makeNavGroups(groups: ComponentGroup[], activeId: string) {
  return groups.map((group) => ({
    title: group.category,
    items: group.subgroups.flatMap((subgroup) => [
      { label: subgroup.label, type: 'label' as const },
      ...subgroup.items.map((item) => ({
        label: item.name,
        href: `#${componentHash(item.id)}`,
        active: item.id === activeId,
      })),
    ]),
  }))
}

function ComponentFallbackImage({ image, name, index }: { image: string; name: string; index: number }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <a className="component-fallback-image-failed" href={image} referrerPolicy="no-referrer" rel="noreferrer" target="_blank">
        <FileImage size={26} />
        <strong>贴图暂时无法直出</strong>
        <span>点击打开原贴图</span>
        <ExternalLink size={15} />
      </a>
    )
  }

  return (
    <a className="component-fallback-image-link" href={image} referrerPolicy="no-referrer" rel="noreferrer" target="_blank">
      <img
        alt={`${name} 贴图 ${index + 1}`}
        decoding="async"
        loading="lazy"
        onError={() => setFailed(true)}
        referrerPolicy="no-referrer"
        src={image}
      />
    </a>
  )
}

function ComponentPreview({ item }: { item: ComponentResource }) {
  const coded = isCoded(item)
  const displayStatus = normalizeStatus(item.status)
  const hasFallback = item.fallbackImages.length > 0 || item.fallbackText || item.fallbackLinks.length > 0

  return (
    <aside className={coded ? 'component-resource-preview is-coded-resource-preview' : 'component-resource-preview'} id={componentHash(item.id)} aria-label="组件内容预览">
      {coded ? null : (
      <div className="component-preview-head">
        <div>
          <p>{item.category} / {item.subcategory && item.subcategory !== '无' ? item.subcategory : '基础组件'}</p>
          <h2>{item.name}</h2>
        </div>
        <span className={`resource-status ${statusClass(item)}`}>{displayStatus}</span>
      </div>
      )}

      {coded ? (
        <div className="component-iframe-shell jdh-iframe-crop">
          <iframe src={item.href} title={`${item.name} JDH 组件库预览`} />
        </div>
      ) : hasFallback ? (
        <div className="component-fallback-panel">
          {item.fallbackImages.length > 0 ? (
            <div className="component-fallback-images">
              {item.fallbackImages.map((image, index) => (
                <ComponentFallbackImage image={image} index={index} key={image} name={item.name} />
              ))}
            </div>
          ) : null}
          {item.fallbackText ? <p className="component-fallback-text">{item.fallbackText}</p> : null}
          {item.fallbackLinks.length > 0 ? (
            <div className="component-fallback-links">
              {item.fallbackLinks.map((link) => (
                <a href={link} key={link} rel="noreferrer" target="_blank">
                  查看贴图链接 <ExternalLink size={14} />
                </a>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        <div className="component-empty-preview">
          <FileImage size={28} />
          <h3>暂无可展示内容</h3>
          <p>这个组件在源表中还没有 JDH 链接，也没有上传贴图。页面会先保留入口，后续表格补齐后可以继续接入。</p>
        </div>
      )}
    </aside>
  )
}

export function Components() {
  const [activeId, setActiveId] = useState(resources[0]?.id ?? '')

  const groups = useMemo(() => groupResources(resources), [])

  useEffect(() => {
    const syncActiveFromHash = () => {
      const hash = window.location.hash.replace('#', '')
      const componentId = hash.startsWith('component-resource-') ? hash.replace('component-resource-', '') : ''
      const directItem = resources.find((item) => item.id === componentId)

      if (directItem) {
        setActiveId(directItem.id)
        return
      }

      const categoryMatch = hash.match(/^component-category-(\d+)$/)
      if (categoryMatch) {
        const group = groups[Number(categoryMatch[1])]
        if (group?.items[0]) setActiveId(group.items[0].id)
      }
    }

    syncActiveFromHash()
    window.addEventListener('hashchange', syncActiveFromHash)

    return () => window.removeEventListener('hashchange', syncActiveFromHash)
  }, [groups])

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
      activeScope="JDH | 组件库"
      navGroups={navGroups}
      scopes={componentScopes}
    >
      <div className="guidelines-doc-canvas doc-canvas-wide component-resource-canvas" id="doc-body">
        <article className="component-article doc-article-wide component-resource-article">
          <section className="component-resource-board component-resource-content-board">
            {activeItem ? <ComponentPreview item={activeItem} key={activeItem.id} /> : null}
          </section>
        </article>
      </div>
    </DocShell>
  )
}
