import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import { HEADERS } from '../../../../../../data/headers'

export async function GET(req: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const studentId = req.headers.get(HEADERS.X_PARENT_STUDENT_ID)

  const { searchParams } = new URL(req.url)
  const queryString = searchParams.toString()

  const apiUrl = `${process.env.API_URL}/${organization}/statistics/student/insights${queryString ? `?${queryString}` : ''}`

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const response = await fetch(apiUrl, {
      method: req.method,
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
      throw new Error(data.error || 'Authentication failed')
    }

    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
