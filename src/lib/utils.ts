export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export function generateTimelineId(title: string): string {
  return title.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')
}

export function validateTimelineData(data: unknown): data is {
  title: string
  date: string
  description: string
} {
  if (typeof data !== 'object' || data === null) return false
  
  const obj = data as Record<string, unknown>
  return (
    typeof obj.title === 'string' &&
    typeof obj.date === 'string' &&
    typeof obj.description === 'string'
  )
}

export function scrollToTimelinePosition(elementId: string): void {
  const element = document.getElementById(elementId)
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }
}