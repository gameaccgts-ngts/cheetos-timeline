import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json({
    message: 'Hello from the Cheetos Timeline API!',
    timestamp: new Date().toISOString(),
    status: 'success'
  })
}

export async function POST() {
  return NextResponse.json({
    message: 'Hello POST from the Cheetos Timeline API!',
    timestamp: new Date().toISOString(),
    status: 'success'
  })
}