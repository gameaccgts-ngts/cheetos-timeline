import { render, screen } from '@testing-library/react'
import { TimelineCard } from '../TimelineCard'
import { TimelineEvent } from '@/lib/timelineData'

jest.mock('framer-motion', () => {
  const React = require('react')
  const MotionComponent = React.forwardRef(
    (props: Record<string, unknown>, ref: React.Ref<HTMLElement>) => {
      const filtered: Record<string, unknown> = {}
      for (const [key, val] of Object.entries(props)) {
        if (
          ![
            'initial', 'animate', 'exit', 'whileInView',
            'whileHover', 'whileTap', 'viewport', 'transition', 'layout',
          ].includes(key)
        ) {
          filtered[key] = val
        }
      }
      return React.createElement('div', { ...filtered, ref })
    }
  )
  MotionComponent.displayName = 'MockMotion'
  return { motion: new Proxy({}, { get: () => MotionComponent }) }
})

const baseEvent: TimelineEvent = {
  id: 'test-event',
  year: 2000,
  date: '2000',
  title: 'Test Event',
  description: 'A test event description',
  category: 'product',
  side: 'left',
  color: '#FF8C00',
}

describe('TimelineCard', () => {
  it('renders event title', () => {
    render(<TimelineCard event={baseEvent} isActive={false} side="left" />)
    expect(screen.getByText('Test Event')).toBeInTheDocument()
  })

  it('renders event year', () => {
    render(<TimelineCard event={baseEvent} isActive={false} side="left" />)
    const elements = screen.getAllByText('2000')
    expect(elements.length).toBeGreaterThanOrEqual(1)
  })

  it('renders event description', () => {
    render(<TimelineCard event={baseEvent} isActive={false} side="left" />)
    expect(screen.getByText('A test event description')).toBeInTheDocument()
  })

  it('renders event date', () => {
    render(<TimelineCard event={baseEvent} isActive={false} side="left" />)
    const elements = screen.getAllByText('2000')
    expect(elements.length).toBeGreaterThanOrEqual(2)
  })

  it('renders category badge for product', () => {
    render(<TimelineCard event={baseEvent} isActive={false} side="left" />)
    expect(screen.getByText('Product Launch')).toBeInTheDocument()
  })

  it('renders category badge for marketing', () => {
    const event = { ...baseEvent, category: 'marketing' as const }
    render(<TimelineCard event={event} isActive={false} side="left" />)
    expect(screen.getByText('Marketing Campaign')).toBeInTheDocument()
  })

  it('renders category badge for corporate', () => {
    const event = { ...baseEvent, category: 'corporate' as const }
    render(<TimelineCard event={event} isActive={false} side="left" />)
    expect(screen.getByText('Corporate Milestone')).toBeInTheDocument()
  })

  it('renders category badge for cultural', () => {
    const event = { ...baseEvent, category: 'cultural' as const }
    render(<TimelineCard event={event} isActive={false} side="left" />)
    expect(screen.getByText('Cultural Impact')).toBeInTheDocument()
  })

  it('renders category badge for mascot', () => {
    const event = { ...baseEvent, category: 'mascot' as const }
    render(<TimelineCard event={event} isActive={false} side="left" />)
    expect(screen.getByText('Mascot Evolution')).toBeInTheDocument()
  })

  it('renders source link when sourceUrl is provided', () => {
    const event = { ...baseEvent, sourceUrl: 'https://example.com' }
    render(<TimelineCard event={event} isActive={false} side="left" />)
    const link = screen.getByText('Learn More')
    expect(link).toBeInTheDocument()
    // Motion mock renders as div, so check parent for href attribute
    const linkContainer = link.closest('[href]')
    expect(linkContainer).toHaveAttribute('href', 'https://example.com')
  })

  it('does not render source link when sourceUrl is not provided', () => {
    render(<TimelineCard event={baseEvent} isActive={false} side="left" />)
    expect(screen.queryByText('Learn More')).not.toBeInTheDocument()
  })

  it('renders with active state', () => {
    const { container } = render(<TimelineCard event={baseEvent} isActive={true} side="left" />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders with right side indicator', () => {
    const { container } = render(<TimelineCard event={baseEvent} isActive={false} side="right" />)
    const sideIndicator = container.querySelector('[class*="-left-4"]')
    expect(sideIndicator).toBeInTheDocument()
  })

  it('renders with left side indicator', () => {
    const { container } = render(<TimelineCard event={baseEvent} isActive={false} side="left" />)
    const sideIndicator = container.querySelector('[class*="-right-4"]')
    expect(sideIndicator).toBeInTheDocument()
  })
})
