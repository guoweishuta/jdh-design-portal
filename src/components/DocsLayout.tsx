import type { ReactNode } from 'react'
import { SidebarNav } from './SidebarNav'

type DocsLayoutProps = {
  items: { id: string; title: string }[]
  children: ReactNode
}

export function DocsLayout({ items, children }: DocsLayoutProps) {
  return (
    <div className="container docs-shell">
      <SidebarNav items={items} />
      <div className="docs-content">{children}</div>
    </div>
  )
}
