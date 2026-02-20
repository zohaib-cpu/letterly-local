import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'
import { HEADERS } from '../../../../data/headers'
import { getSession } from '../../../../lib/auth'

export async function POST(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const formData = await request.json()
  const studentId = request.headers.get(HEADERS.X_PARENT_STUDENT_ID)

  const session = await getSession()

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const response = await fetch(`${process.env.API_URL}/${organization}/promo-codes`, {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`,
        ...(studentId && { [HEADERS.X_PARENT_STUDENT_ID]: studentId })
      }
    })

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

export async function DELETE(
  request: NextRequest,
  {
    params
  }: {
    params: { organization: string }
  }
) {
  const { organization } = params
  const studentId = request.headers.get(HEADERS.X_PARENT_STUDENT_ID)

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const apiUrl = `${process.env.API_URL}/${organization}/promo-codes`

    const response = await fetch(apiUrl, {
      method: 'DELETE',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`,
        ...(studentId && { [HEADERS.X_PARENT_STUDENT_ID]: studentId })
      }
    })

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
