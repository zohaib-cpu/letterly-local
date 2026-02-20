import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'
import { getSession } from '@/lib/auth'

export async function PATCH(request: NextRequest) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const apiUrl = `${process.env.API_URL}/static/social-login/confirm`
    const formData = await request.json()

    const response = await fetch(apiUrl, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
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
