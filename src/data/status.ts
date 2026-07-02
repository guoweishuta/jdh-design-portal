export type ResourceStatus = 'Available' | 'Building' | 'Coming Soon'

export function getStatusLabel(status: string) {
  if (status === 'Available') return '已可用'
  if (status === 'Building') return '建设中'
  return '即将上线'
}

export function getStatusClass(status: string) {
  if (status === 'Available') return 'available'
  if (status === 'Building') return 'building'
  return 'soon'
}
