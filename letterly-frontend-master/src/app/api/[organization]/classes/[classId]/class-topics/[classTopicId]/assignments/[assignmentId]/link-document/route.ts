import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'
import process from 'node:process'

export async function POST(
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

    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/link-document`

    const formData = await request.json()

    const response = await fetch(apiUrl, {
      method: 'POST',
      body: JSON.stringify(formData),
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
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
