import { NextRequest, NextResponse } from 'next/server'
import * as process from 'node:process'

export async function POST(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const { code } = await request.json()

  const headers = request.headers

  const xForwardedFor = headers.get('x-forwarded-for') || ''
  const xBrowserId = headers.get('x-browser-id') || ''

  const response = await fetch(`${process.env.API_URL}/${organization}/auth/login/code`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: '*/*',
      'x-lang': 'en',
      'x-browser-id': xBrowserId,
      'x-forwarded-for': xForwardedFor
    },
    body: JSON.stringify({ code })
  })

  const data = await response.json()

  if (!response.ok) {
    return NextResponse.json(
      { error: data.message || 'Authentication failed' },
      { status: response.status }
    )
  }

  return NextResponse.json(data)
}
