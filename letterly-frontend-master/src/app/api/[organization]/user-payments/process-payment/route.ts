import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'
import { HEADERS } from '../../../../../data/headers'
import { getSession } from '../../../../../lib/auth'

export async function POST(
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

    const searchParams = request.nextUrl.searchParams
    const queryString = searchParams.toString()

    const apiUrl = `${process.env.API_URL}/${organization}/user-payments/process-payment${queryString ? `?${queryString}` : ''}`

    const response = await fetch(apiUrl, {
      method: 'POST',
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
