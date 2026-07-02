import { ArrowRight, Blocks, BookOpen, Sparkles, Users, Workflow, Wrench } from 'lucide-react'
import { Button } from './Button'
import { Card } from './Card'

const icons = {
  sparkles: Sparkles,
  workflow: Workflow,
  book: BookOpen,
  blocks: Blocks,
  users: Users,
  wrench: Wrench,
}

type ResourceCardProps = {
  title: string
  description: string
  href: string
  icon: keyof typeof icons
}

export function ResourceCard({ title, description, href, icon }: ResourceCardProps) {
  const Icon = icons[icon]

  return (
    <Card className="resource-card">
      <span className="card-icon">
        <Icon size={22} strokeWidth={1.8} />
      </span>
      <h3>{title}</h3>
      <p>{description}</p>
      <Button href={href} variant="text">
        查看入口 <ArrowRight size={16} />
      </Button>
    </Card>
  )
}
