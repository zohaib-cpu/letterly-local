import { getSession } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function PATCH(
  request: NextRequest,
  {
    params
  }: {
    params: {
      organization: string
      classId: number
      classTopicId: number
      assignmentId: number
      id: number
    }
  }
) {
  const { organization, classId, classTopicId, assignmentId, id } = params
  const bodyData = await request.json()
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const response = await fetch(
      `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/publishing-denied`,
      {
        method: 'PATCH',
        body: JSON.stringify(bodyData),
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
