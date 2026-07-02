import { Button } from '../components/Button'
import { Section } from '../components/Section'

type ComingSoonProps = {
  title: string
  description: string
}

export function ComingSoon({ title, description }: ComingSoonProps) {
  return (
    <Section>
      <div className="container">
        <p className="eyebrow">Coming Soon</p>
        <h1 className="page-title">{title}</h1>
        <p className="page-lede">{description}</p>
        <div className="actions-row">
          <Button href="/" variant="secondary">
            返回首页
          </Button>
          <Button href="/guidelines">查看设计规范</Button>
        </div>
      </div>
    </Section>
  )
}
