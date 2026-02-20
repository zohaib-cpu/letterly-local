import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'

export async function POST(request: NextRequest) {
  try {
    const apiUrl = `${process.env.API_URL}/static/social-login`
    const formData = await request.json()

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-lang': 'en'
      },
      body: JSON.stringify(formData)
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('API Error:', data)
      return NextResponse.json({ error: data.message }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Route Error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
