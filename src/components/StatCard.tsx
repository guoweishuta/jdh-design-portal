import { Card } from './Card'

type StatCardProps = {
  value: number
  label: string
}

export function StatCard({ value, label }: StatCardProps) {
  return (
    <Card className="stat-card">
      <strong>{value}</strong>
      <span>{label}</span>
    </Card>
  )
}
