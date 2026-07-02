import type { ReactNode } from 'react'

type ButtonProps = {
  href?: string
  variant?: 'primary' | 'secondary' | 'text'
  children: ReactNode
}

export function Button({ href = '#', variant = 'primary', children }: ButtonProps) {
  return (
    <a className={`button ${variant}`} href={href}>
      {children}
    </a>
  )
}
