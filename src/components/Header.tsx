import { navItems } from '../data/nav'
import { Languages, Search } from 'lucide-react'

export function Header() {
  const currentPath = window.location.pathname.replace(/\/$/, '') || '/'

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="JDH Design 首页">
          <span className="brand-logo">
            <span className="brand-jdh">JDH</span>
            <span className="brand-leaf" aria-hidden="true" />
            <span className="brand-design">esign</span>
          </span>
          <span className="brand-meta">
            <span className="brand-title">JDH Design</span>
            <span className="brand-subtitle">Experience Design Studio</span>
          </span>
        </a>
        <nav className="nav-links" aria-label="主导航">
          {navItems.map((item) => {
            const normalized = item.href.replace(/\/$/, '') || '/'
            const active = normalized === '/' ? currentPath === '/' : currentPath === normalized || currentPath.startsWith(`${normalized}/`)
            return (
              <a className={active ? 'active' : undefined} href={item.href} key={item.href}>
                {item.label}
              </a>
            )
          })}
        </nav>
        <div className="header-tools" aria-label="页面工具">
          <button aria-label="搜索" type="button">
            <Search size={20} />
          </button>
          <button aria-label="语言切换" type="button">
            <Languages size={20} />
          </button>
          <a className="login-pill" href="#">
            登录
          </a>
        </div>
      </div>
    </header>
  )
}
