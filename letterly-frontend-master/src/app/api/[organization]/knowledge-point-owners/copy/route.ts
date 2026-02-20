import { getSession } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const formData = await request.json()

  const session = await getSession()

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const response = await fetch(
      `${process.env.API_URL}/${organization}/knowledge-point-owners/copy`,
      {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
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
