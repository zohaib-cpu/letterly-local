import { NextRequest, NextResponse } from 'next/server'
import * as process from 'node:process'

export async function POST(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const formData = await request.json()

  try {
    const response = await fetch(
      `${process.env.API_URL}/${organization}/onboarding/parent-with-student`,
      {
        method: 'POST',
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
          'x-lang': 'en'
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

export async function PATCH(
  request: NextRequest,
  { params }: { params: { organization: string } }
) {
  const { organization } = params
  const formData = await request.json()

  try {
    const response = await fetch(
      `${process.env.API_URL}/${organization}/onboarding/parent-with-student`,
      {
        method: 'PATCH',
        body: JSON.stringify(formData),
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
          'x-lang': 'en'
        }
      }
    )

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json({ error: data.message }, { status: response.status })
    }

    return NextResponse.json(data)
  } catch (error) {
    console.log('error', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
