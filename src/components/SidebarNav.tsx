type SidebarNavProps = {
  items: { id: string; title: string }[]
}

export function SidebarNav({ items }: SidebarNavProps) {
  return (
    <aside className="docs-sidebar">
      <p className="sidebar-title">规范目录</p>
      <nav className="sidebar-nav" aria-label="设计规范目录">
        {items.map((item, index) => (
          <a className={index === 0 ? 'active' : undefined} href={`#${item.id}`} key={item.id}>
            {item.title}
            <span>{String(index + 1).padStart(2, '0')}</span>
          </a>
        ))}
      </nav>
    </aside>
  )
}
