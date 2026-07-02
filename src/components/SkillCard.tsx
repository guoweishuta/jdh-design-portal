import { Card } from './Card'
import { Tag } from './Tag'

type SkillCardProps = {
  title: string
  description: string
  status: string
  tags: string[]
}

export function SkillCard({ title, description, status, tags }: SkillCardProps) {
  return (
    <Card className="skill-card">
      <Tag status>{status}</Tag>
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="tag-row">
        {tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </Card>
  )
}
