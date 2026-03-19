import { render, screen } from '@testing-library/react'
import { Header } from '../Header'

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

describe('Header', () => {
  it('renders the CHEETOS title', () => {
    render(<Header />)
    expect(screen.getByText('CHEETOS')).toBeInTheDocument()
  })

  it('renders the Timeline subtitle', () => {
    render(<Header />)
    expect(screen.getByText('Timeline')).toBeInTheDocument()
  })

  it('renders the description text', () => {
    render(<Header />)
    expect(screen.getByText(/Explore 75\+ years/)).toBeInTheDocument()
  })

  it('renders SCROLL TO EXPLORE text', () => {
    render(<Header />)
    expect(screen.getByText('SCROLL TO EXPLORE')).toBeInTheDocument()
  })
})
