import { useState, type ReactNode } from 'react'
import { ChevronDown, ExternalLink } from 'lucide-react'

export type DocScope = {
  label: string
  description: string
}

export type DocNavGroup = {
  title: string
  items: {
    label: string
    href?: string
    active?: boolean
    external?: boolean
    type?: 'link' | 'label'
  }[]
}

type DocShellProps = {
  activeScope?: string
  children: ReactNode
  navGroups: DocNavGroup[]
  primaryAction?: {
    href: string
    label: string
  }
  scopes: DocScope[]
}

function DocShellGroup({ group }: { group: DocNavGroup }) {
  const [open, setOpen] = useState(true)

  return (
    <section className={open ? 'guidelines-nav-group open' : 'guidelines-nav-group'}>
      <button aria-expanded={open} className="guidelines-nav-title" onClick={() => setOpen((value) => !value)} type="button">
        <span>{group.title}</span>
        <ChevronDown size={16} />
      </button>
      <div className="guidelines-nav-items" hidden={!open}>
        {group.items.map((item) =>
          item.type === 'label' ? (
            <span className="guidelines-nav-label" key={`${group.title}-${item.label}`}>
              {item.label}
            </span>
          ) : (
            <a
              className={item.active ? 'active' : undefined}
              href={item.href ?? '#doc-body'}
              key={`${group.title}-${item.label}`}
              rel={item.external ? 'noreferrer' : undefined}
              target={item.external ? '_blank' : undefined}
            >
              {item.label}
            </a>
          ),
        )}
      </div>
    </section>
  )
}

export function DocShell({
  activeScope,
  children,
  navGroups,
  primaryAction,
  scopes,
}: DocShellProps) {
  const initialScope = scopes.find((scope) => scope.label === activeScope) ?? scopes[0]
  const [selectedScope, setSelectedScope] = useState(initialScope)
  const [scopeMenuOpen, setScopeMenuOpen] = useState(false)
  const [scopePrefix, scopeName] = selectedScope.label.split(' | ')

  return (
    <main className="guidelines-doc-page doc-shell-page">
      <aside className="guidelines-doc-sidebar" aria-label="文档目录">
        <div className="guidelines-scope-switcher">
          <button
            aria-expanded={scopeMenuOpen}
            className="guidelines-doc-brand"
            onClick={() => setScopeMenuOpen((value) => !value)}
            type="button"
          >
            <strong>{scopePrefix}</strong>
            {scopeName ? <span>|</span> : null}
            {scopeName ? <strong>{scopeName}</strong> : null}
            <ChevronDown size={16} />
          </button>
          {scopeMenuOpen ? (
            <div className="guidelines-scope-menu" role="menu">
              {scopes.map((scope) => (
                <button
                  className={scope.label === selectedScope.label ? 'active' : undefined}
                  key={scope.label}
                  onClick={() => {
                    setSelectedScope(scope)
                    setScopeMenuOpen(false)
                  }}
                  role="menuitem"
                  type="button"
                >
                  <strong>{scope.label}</strong>
                  <span>{scope.description}</span>
                </button>
              ))}
            </div>
          ) : null}
        </div>

        <nav className="guidelines-doc-nav">
          {navGroups.map((group) => (
            <DocShellGroup group={group} key={group.title} />
          ))}
        </nav>
      </aside>

      <section className="guidelines-doc-workspace">
        {primaryAction ? (
          <header className="guidelines-doc-topbar">
            <a className="guidelines-doc-link" href={primaryAction.href} rel="noreferrer" target="_blank">
              {primaryAction.label} <ExternalLink size={15} />
            </a>
          </header>
        ) : null}

        {children}
      </section>
    </main>
  )
}
