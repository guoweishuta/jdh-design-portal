import type { ReactNode } from 'react'

type CardProps = {
  className?: string
  children: ReactNode
}

export function Card({ className = '', children }: CardProps) {
  return <article className={`card ${className}`.trim()}>{children}</article>
}
