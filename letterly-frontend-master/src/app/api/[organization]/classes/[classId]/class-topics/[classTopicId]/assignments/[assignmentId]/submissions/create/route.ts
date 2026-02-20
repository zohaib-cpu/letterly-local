import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'

export async function POST(
  request: NextRequest,
  {
    params
  }: {
    params: { organization: string; classId: string; classTopicId: string; assignmentId: string }
  }
) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { organization, classId, classTopicId, assignmentId } = params
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/create${studentId ? `?studentId=${studentId}` : ''}`

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      try {
        // Try to parse the error as JSON and extract the message
        const errorJson = JSON.parse(errorText)
        const errorMessage =
          errorJson.message || errorJson.error || `Request failed with status ${response.status}`
        return NextResponse.json({ error: errorMessage }, { status: response.status })
      } catch {
        // If parsing fails, return the text as-is or a generic message
        return NextResponse.json(
          { error: errorText || `Request failed with status ${response.status}` },
          { status: response.status }
        )
      }
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Submission create error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
