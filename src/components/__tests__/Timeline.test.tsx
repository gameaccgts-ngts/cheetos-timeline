import { render, screen, act } from '@testing-library/react'
import { Timeline } from '../Timeline'

const mockOn: jest.Mock = jest.fn(() => jest.fn())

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
      // Use the 'as' prop or default to 'div' - need to figure out element type
      return React.createElement(filtered.as || 'div', { ...filtered, ref })
    }
  )
  MotionComponent.displayName = 'MockMotion'

  const handler = {
    get: () => MotionComponent,
  }
  const motion = new Proxy({}, handler)

  return {
    motion,
    useScroll: jest.fn(() => ({
      scrollYProgress: {
        on: mockOn,
      },
    })),
    useTransform: jest.fn(
      (_value: unknown, _input: unknown, output: unknown) =>
        Array.isArray(output) ? output[0] : output
    ),
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
  }
})

// Mock IntersectionObserver
const mockObserve = jest.fn()
const mockUnobserve = jest.fn()
let intersectionCallback: IntersectionObserverCallback

beforeEach(() => {
  mockOn.mockClear()
  mockOn.mockReturnValue(jest.fn())
  mockObserve.mockClear()
  mockUnobserve.mockClear()

  global.IntersectionObserver = jest.fn((callback) => {
    intersectionCallback = callback
    return {
      observe: mockObserve,
      unobserve: mockUnobserve,
      disconnect: jest.fn(),
      root: null,
      rootMargin: '',
      thresholds: [],
      takeRecords: () => [],
    }
  }) as unknown as typeof IntersectionObserver
})

describe('Timeline', () => {
  it('renders the timeline container', () => {
    const { container } = render(<Timeline />)
    expect(container.firstChild).toBeInTheDocument()
  })

  it('renders all timeline events', () => {
    render(<Timeline />)
    expect(screen.getByText('The Birth of Cheetos')).toBeInTheDocument()
    expect(screen.getByText('Chester Cheetah Debuts')).toBeInTheDocument()
    expect(screen.getByText("Flamin' Hot Revolution")).toBeInTheDocument()
    expect(screen.getByText('Wednesday Partnership')).toBeInTheDocument()
  })

  it('subscribes to scroll progress using on("change")', () => {
    render(<Timeline />)
    expect(mockOn).toHaveBeenCalledWith('change', expect.any(Function))
  })

  it('unsubscribes from scroll progress on unmount', () => {
    const mockUnsubscribe = jest.fn()
    mockOn.mockReturnValue(mockUnsubscribe)

    const { unmount } = render(<Timeline />)
    unmount()

    expect(mockUnsubscribe).toHaveBeenCalled()
  })

  it('sets up IntersectionObserver for timeline events', () => {
    render(<Timeline />)
    expect(global.IntersectionObserver).toHaveBeenCalledWith(
      expect.any(Function),
      expect.objectContaining({
        threshold: 0.5,
        rootMargin: '-20% 0px -20% 0px',
      })
    )
  })

  it('observes all event elements', () => {
    render(<Timeline />)
    expect(mockObserve).toHaveBeenCalled()
  })

  it('unobserves elements on unmount', () => {
    const { unmount } = render(<Timeline />)
    unmount()
    expect(mockUnobserve).toHaveBeenCalled()
  })

  it('sets active event when intersection observer triggers', () => {
    render(<Timeline />)

    const mockEntry = {
      isIntersecting: true,
      target: {
        getAttribute: jest.fn(() => 'flamin-hot-launch'),
      },
    }

    act(() => {
      intersectionCallback(
        [mockEntry] as unknown as IntersectionObserverEntry[],
        {} as IntersectionObserver
      )
    })

    expect(mockEntry.target.getAttribute).toHaveBeenCalledWith('data-event-id')
  })

  it('does not set active event when entry is not intersecting', () => {
    render(<Timeline />)

    const mockEntry = {
      isIntersecting: false,
      target: {
        getAttribute: jest.fn(() => 'flamin-hot-launch'),
      },
    }

    act(() => {
      intersectionCallback(
        [mockEntry] as unknown as IntersectionObserverEntry[],
        {} as IntersectionObserver
      )
    })

    expect(mockEntry.target.getAttribute).not.toHaveBeenCalled()
  })

  it('handles intersection entry with no event id', () => {
    render(<Timeline />)

    const mockEntry = {
      isIntersecting: true,
      target: {
        getAttribute: jest.fn(() => null),
      },
    }

    act(() => {
      intersectionCallback(
        [mockEntry] as unknown as IntersectionObserverEntry[],
        {} as IntersectionObserver
      )
    })
  })

  it('updates scroll progress when scroll callback fires', () => {
    let scrollCallback: (_v: number) => void
    mockOn.mockImplementation((_ev: string, cb: (_v: number) => void) => {
      scrollCallback = cb
      return jest.fn()
    })

    render(<Timeline />)

    act(() => {
      scrollCallback!(0.5)
    })

    // At 0.5 progress: Math.round(1948 + (2025 - 1948) * 0.5) = 1987
    const elements = screen.getAllByText('1987')
    expect(elements.length).toBeGreaterThan(0)
  })

  it('displays correct year at start of timeline', () => {
    let scrollCallback: (_v: number) => void
    mockOn.mockImplementation((_ev: string, cb: (_v: number) => void) => {
      scrollCallback = cb
      return jest.fn()
    })

    render(<Timeline />)

    act(() => {
      scrollCallback!(0)
    })

    const elements = screen.getAllByText('1948')
    expect(elements.length).toBeGreaterThanOrEqual(1)
  })

  it('displays correct year at end of timeline', () => {
    let scrollCallback: (_v: number) => void
    mockOn.mockImplementation((_ev: string, cb: (_v: number) => void) => {
      scrollCallback = cb
      return jest.fn()
    })

    render(<Timeline />)

    act(() => {
      scrollCallback!(1)
    })

    const elements = screen.getAllByText('2025')
    expect(elements.length).toBeGreaterThanOrEqual(1)
  })

  it('renders events on both left and right sides', () => {
    const { container } = render(<Timeline />)
    const leftEvents = container.querySelectorAll('[class*="justify-end"]')
    const rightEvents = container.querySelectorAll('[class*="justify-start"]')
    expect(leftEvents.length).toBeGreaterThan(0)
    expect(rightEvents.length).toBeGreaterThan(0)
  })

  it('renders the scroll progress indicator', () => {
    const { container } = render(<Timeline />)
    const fixedElements = container.querySelectorAll('[class*="fixed"]')
    expect(fixedElements.length).toBeGreaterThan(0)
  })
})
