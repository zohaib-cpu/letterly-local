import { getSession } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function PATCH(
  request: NextRequest,
  {
    params
  }: {
    params: { organization: string; classId: number; classTopicId: number; assignmentId: number }
  }
) {
  const { organization, classId, classTopicId, assignmentId } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const queryString = searchParams.toString()

    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/student/${assignmentId}/mark-as-complete${queryString ? `?${queryString}` : ''}`

    const response = await fetch(apiUrl, {
      method: 'PATCH',
      headers: {
        Accept: 'application/json',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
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
