import { render } from '@testing-library/react'
import { ExternalLinkIcon, CheetosIcon } from '../Icons'

describe('ExternalLinkIcon', () => {
  it('renders with default className', () => {
    const { container } = render(<ExternalLinkIcon />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('w-5', 'h-5')
  })

  it('renders with custom className', () => {
    const { container } = render(<ExternalLinkIcon className="w-8 h-8" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('w-8', 'h-8')
  })

  it('has aria-hidden attribute', () => {
    const { container } = render(<ExternalLinkIcon />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })
})

describe('CheetosIcon', () => {
  it('renders with default className', () => {
    const { container } = render(<CheetosIcon />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('w-8', 'h-8')
  })

  it('renders with custom className', () => {
    const { container } = render(<CheetosIcon className="w-16 h-16" />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveClass('w-16', 'h-16')
  })

  it('has aria-hidden attribute', () => {
    const { container } = render(<CheetosIcon />)
    const svg = container.querySelector('svg')
    expect(svg).toHaveAttribute('aria-hidden', 'true')
  })
})
