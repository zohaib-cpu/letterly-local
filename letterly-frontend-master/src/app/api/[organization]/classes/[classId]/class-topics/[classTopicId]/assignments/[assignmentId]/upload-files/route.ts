import { getSession } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(
  request: NextRequest,
  {
    params
  }: {
    params: {
      organization: string
      classId: number
      classTopicId: number
      assignmentId: number
    }
  }
) {
  const { organization, classId, classTopicId, assignmentId } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()

    const searchParams = request.nextUrl.searchParams
    const queryString = searchParams.toString()

    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/upload-files${queryString ? `?${queryString}` : ''}`

    const response = await fetch(apiUrl, {
      method: 'POST',
      body: formData,
      headers: {
        Accept: 'application/json',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      try {
        const errorJson = JSON.parse(errorText)
        throw new Error(errorJson.error || `Request failed with status ${response.status}`)
      } catch (e) {
        throw new Error(`Request failed with status ${response.status}: ${errorText}`)
      }
    }

    const data = await response.json()
    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in POST handler:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
