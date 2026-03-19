import { render } from '@testing-library/react'
import Home from '../app/page'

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
  return {
    motion: new Proxy({}, { get: () => MotionComponent }),
    useScroll: jest.fn(() => ({
      scrollYProgress: { on: jest.fn(() => jest.fn()) },
    })),
    useTransform: jest.fn(
      (_value: unknown, _input: unknown, output: unknown) =>
        Array.isArray(output) ? output[0] : output
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  }
})

beforeEach(() => {
  global.IntersectionObserver = jest.fn(() => ({
    observe: jest.fn(),
    unobserve: jest.fn(),
    disconnect: jest.fn(),
    root: null,
    rootMargin: '',
    thresholds: [],
    takeRecords: () => [],
  })) as unknown as typeof IntersectionObserver
})

describe('Home Page', () => {
  it('renders without crashing', () => {
    const { container } = render(<Home />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders the main container', () => {
    const { container } = render(<Home />)
    expect(container.querySelector('.min-h-screen')).toBeInTheDocument()
  })

  it('renders Header, Timeline, and Footer components', () => {
    const { container } = render(<Home />)
    // Check content from each component
    expect(container.textContent).toContain('CHEETOS')
    expect(container.textContent).toContain('Timeline')
  })
})
