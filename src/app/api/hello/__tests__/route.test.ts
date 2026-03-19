jest.mock('next/server', () => ({
  NextResponse: {
    json: (data: any) => ({
      json: () => Promise.resolve(data),
      status: 200,
    }),
  },
}))

describe('/api/hello route validation', () => {
  it('validates route module structure', () => {
    const route = require('../route')
    expect(route.GET).toBeDefined()
    expect(route.POST).toBeDefined()
    expect(typeof route.GET).toBe('function')
    expect(typeof route.POST).toBe('function')
  })

  it('validates GET function returns expected structure', async () => {
    const { GET } = require('../route')
    const response = await GET()
    const data = await response.json()

    expect(data.message).toBe('Hello from the Cheetos Timeline API!')
    expect(data.status).toBe('success')
    expect(data.timestamp).toBeDefined()
    expect(typeof data.timestamp).toBe('string')
  })

  it('validates POST function returns expected structure', async () => {
    const { POST } = require('../route')
    const response = await POST()
    const data = await response.json()

    expect(data.message).toBe('Hello POST from the Cheetos Timeline API!')
    expect(data.status).toBe('success')
    expect(data.timestamp).toBeDefined()
    expect(typeof data.timestamp).toBe('string')
  })

  it('validates timestamp format', async () => {
    const { GET } = require('../route')
    const response = await GET()
    const data = await response.json()

    const timestamp = new Date(data.timestamp)
    expect(timestamp).toBeInstanceOf(Date)
    expect(!isNaN(timestamp.getTime())).toBe(true)
  })

  it('validates different timestamps for multiple calls', async () => {
    const { GET } = require('../route')
    
    const response1 = await GET()
    const data1 = await response1.json()
    
    // Wait to ensure different timestamps
    await new Promise(resolve => setTimeout(resolve, 10))
    
    const response2 = await GET()
    const data2 = await response2.json()

    // Check that both timestamps are valid dates and are different
    expect(new Date(data1.timestamp)).toBeInstanceOf(Date)
    expect(new Date(data2.timestamp)).toBeInstanceOf(Date)
    expect(data1.timestamp).not.toBe(data2.timestamp)
  })
})