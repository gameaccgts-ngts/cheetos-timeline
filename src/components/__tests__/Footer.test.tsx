import { render, screen } from '@testing-library/react'
import { Footer } from '../Footer'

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

describe('Footer', () => {
  it('renders the CHEETOS brand name', () => {
    render(<Footer />)
    expect(screen.getByText('CHEETOS')).toBeInTheDocument()
  })

  it('renders Timeline Stats section', () => {
    render(<Footer />)
    expect(screen.getByText('Timeline Stats')).toBeInTheDocument()
    expect(screen.getByText('25')).toBeInTheDocument()
    expect(screen.getByText('77')).toBeInTheDocument()
  })

  it('renders Explore More links', () => {
    render(<Footer />)
    expect(screen.getByText('Official Cheetos Site')).toBeInTheDocument()
    expect(screen.getByText('PepsiCo Brand Info')).toBeInTheDocument()
    expect(screen.getByText('Chester Cheetah')).toBeInTheDocument()
  })

  it('renders copyright with current year', () => {
    render(<Footer />)
    const year = new Date().getFullYear()
    expect(screen.getByText(new RegExp(`© ${year}`))).toBeInTheDocument()
  })

  it('renders Made with text', () => {
    render(<Footer />)
    expect(screen.getByText('Made with')).toBeInTheDocument()
    expect(screen.getByText('and Next.js')).toBeInTheDocument()
  })
})
