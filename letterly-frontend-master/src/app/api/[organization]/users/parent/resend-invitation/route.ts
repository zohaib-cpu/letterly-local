import { NextRequest, NextResponse } from 'next/server'
import { getSession } from 'lib/auth'
import * as process from 'node:process'

export async function POST(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params

  try {
    const payload = await request.json()
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const response = await fetch(
      `${process.env.API_URL}/${organization}/users/parent/resend-invitation`,
      {
        method: 'POST',
        body: JSON.stringify(payload),
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
          'x-lang': 'en',
          Authorization: `Bearer ${session.accessToken}`
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.message }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
