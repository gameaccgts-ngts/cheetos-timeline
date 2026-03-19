import { formatDate, generateTimelineId, validateTimelineData, scrollToTimelinePosition } from '../utils'

describe('formatDate', () => {
  it('formats date correctly', () => {
    const date = new Date('2024-01-15T12:00:00.000Z')
    const formatted = formatDate(date)
    expect(formatted).toMatch(/January 1[45], 2024/)
  })

  it('handles different dates', () => {
    const date = new Date('1948-12-25T12:00:00.000Z')
    const formatted = formatDate(date)
    expect(formatted).toMatch(/December 2[45], 1948/)
  })
})

describe('generateTimelineId', () => {
  it('converts title to valid id', () => {
    expect(generateTimelineId('Cheetos Invented')).toBe('cheetos-invented')
  })

  it('handles special characters', () => {
    expect(generateTimelineId('Flamin\' Hot® Cheetos!')).toBe('flamin-hot-cheetos')
  })

  it('handles multiple spaces', () => {
    expect(generateTimelineId('The   Great    Cheetos   Era')).toBe('the-great-cheetos-era')
  })

  it('handles empty string', () => {
    expect(generateTimelineId('')).toBe('')
  })
})

describe('validateTimelineData', () => {
  it('validates correct timeline data', () => {
    const validData = {
      title: 'Test Title',
      date: '2024-01-01',
      description: 'Test Description'
    }
    expect(validateTimelineData(validData)).toBe(true)
  })

  it('rejects data with missing fields', () => {
    const invalidData = {
      title: 'Test Title',
      date: '2024-01-01'
    }
    expect(validateTimelineData(invalidData)).toBe(false)
  })

  it('rejects non-object data', () => {
    expect(validateTimelineData('string')).toBe(false)
    expect(validateTimelineData(123)).toBe(false)
    expect(validateTimelineData(null)).toBe(false)
    expect(validateTimelineData(undefined)).toBe(false)
  })

  it('rejects data with wrong field types', () => {
    const invalidData = {
      title: 123,
      date: '2024-01-01',
      description: 'Test Description'
    }
    expect(validateTimelineData(invalidData)).toBe(false)
  })
})

describe('scrollToTimelinePosition', () => {
  beforeEach(() => {
    document.body.innerHTML = ''
  })

  it('scrolls to existing element', () => {
    const mockScrollIntoView = jest.fn()
    const element = document.createElement('div')
    element.id = 'test-element'
    element.scrollIntoView = mockScrollIntoView
    document.body.appendChild(element)

    scrollToTimelinePosition('test-element')

    expect(mockScrollIntoView).toHaveBeenCalledWith({
      behavior: 'smooth',
      block: 'center'
    })
  })

  it('handles non-existing element gracefully', () => {
    const consoleSpy = jest.spyOn(console, 'error').mockImplementation()
    
    scrollToTimelinePosition('non-existing-element')
    
    expect(consoleSpy).not.toHaveBeenCalled()
    consoleSpy.mockRestore()
  })
})