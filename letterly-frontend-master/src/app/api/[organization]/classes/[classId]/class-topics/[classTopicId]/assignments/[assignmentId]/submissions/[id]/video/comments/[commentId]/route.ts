import { NextRequest, NextResponse } from 'next/server'
import { getSession } from '@/lib/auth'

export async function GET(
  request: NextRequest,
  {
    params
  }: {
    params: {
      organization: string
      classId: string
      classTopicId: string
      assignmentId: string
      id: string
      commentId: string
    }
  }
) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { organization, classId, classTopicId, assignmentId, id, commentId } = params
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/${commentId}${studentId ? `?studentId=${studentId}` : ''}`

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json({ error: errorText }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Video comment get error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function PATCH(
  request: NextRequest,
  {
    params
  }: {
    params: {
      organization: string
      classId: string
      classTopicId: string
      assignmentId: string
      id: string
      commentId: string
    }
  }
) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { organization, classId, classTopicId, assignmentId, id, commentId } = params
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/${commentId}${studentId ? `?studentId=${studentId}` : ''}`

    const body = await request.json()

    const response = await fetch(apiUrl, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      },
      body: JSON.stringify(body)
    })

    if (!response.ok) {
      const errorText = await response.text()
      return NextResponse.json({ error: errorText }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Video comment update error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}

export async function POST(
  request: NextRequest,
  {
    params
  }: {
    params: {
      organization: string
      classId: string
      classTopicId: string
      assignmentId: string
      id: string
      commentId: string
    }
  }
) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { organization, classId, classTopicId, assignmentId, id, commentId } = params
    const { searchParams } = new URL(request.url)
    const studentId = searchParams.get('studentId')
    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/video/comments/${commentId}/delete${studentId ? `?studentId=${studentId}` : ''}`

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
      return NextResponse.json({ error: errorText }, { status: response.status })
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Video comment delete error:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}
