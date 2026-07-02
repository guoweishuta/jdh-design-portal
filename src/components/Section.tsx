import type { ReactNode } from 'react'

type SectionProps = {
  children: ReactNode
  tone?: 'default' | 'soft' | 'mint'
}

export function Section({ children, tone = 'default' }: SectionProps) {
  return <section className={`section ${tone === 'default' ? '' : tone}`}>{children}</section>
}
