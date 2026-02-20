import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'

export async function POST(
  request: NextRequest,
  {
    params
  }: {
    params: {
      organization: string
      classId: number
      classTopicId: number
    }
  }
) {
  const { organization, classId, classTopicId } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Get the request body
    const body = await request.json()

    // Ensure studentIds and assignmentIds are numbers (not strings)
    const processedBody = {
      ...body,
      studentIds: body.studentIds?.map((id: any) => Number(id)) || [],
      ...(body.assignmentIds && {
        assignmentIds: body.assignmentIds.map((id: any) => Number(id))
      })
    }

    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/submissions/status-matrix`

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      },
      body: JSON.stringify(processedBody)
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Failed to fetch student assignment status matrix')
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error fetching student assignment status matrix:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
