import { getStatusClass, getStatusLabel } from '../data/status'

type TagProps = {
  children: string
  status?: boolean
}

export function Tag({ children, status = false }: TagProps) {
  const className = status ? `tag ${getStatusClass(children)}` : 'tag'
  return <span className={className}>{status ? getStatusLabel(children) : children}</span>
}
