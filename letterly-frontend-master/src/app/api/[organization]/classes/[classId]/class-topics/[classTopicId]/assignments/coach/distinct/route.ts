import { NextRequest, NextResponse } from 'next/server'
import { getSession } from 'lib/auth'
import * as process from 'node:process'

export async function GET(
  request: NextRequest,
  { params }: { params: { organization: string; classId: number; classTopicId: number } }
) {
  const { organization, classId, classTopicId } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const queryString = searchParams.toString()

    const response = await fetch(
      `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/coach/distinct${queryString ? `?${queryString}` : ''}`,
      {
        method: 'GET',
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
