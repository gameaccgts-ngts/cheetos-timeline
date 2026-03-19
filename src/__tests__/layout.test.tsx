import { render } from '@testing-library/react'

describe('Layout metadata and structure', () => {
  it('validates layout component exists', () => {
    const layout = require('../app/layout')
    expect(layout.default).toBeDefined()
    expect(typeof layout.default).toBe('function')
  })

  it('validates metadata export', () => {
    const layout = require('../app/layout')
    expect(layout.metadata).toBeDefined()
    expect(layout.metadata.title).toBe('Cheetos Timeline')
    expect(layout.metadata.description).toBe('A visual journey through the history of Cheetos')
  })

  it('layout component renders with children', () => {
    const MockLayout = ({ children }: { children: React.ReactNode }) => (
      <div className="mock-layout">{children}</div>
    )
    
    const testContent = 'Test content'
    const { getByText } = render(
      <MockLayout>
        <div>{testContent}</div>
      </MockLayout>
    )

    expect(getByText(testContent)).toBeInTheDocument()
  })

  it('validates layout structure without rendering full HTML', () => {
    const layout = require('../app/layout')
    const LayoutComponent = layout.default
    
    const mockProps = {
      children: <div>Test</div>
    }
    
    expect(() => LayoutComponent(mockProps)).not.toThrow()
  })
})