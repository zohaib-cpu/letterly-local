import { getSession } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(
  request: NextRequest,
  {
    params
  }: {
    params: {
      id: number
      organization: string
      classId: number
      classTopicId: number
      assignmentId: number
    }
  }
) {
  const { id, organization, classId, classTopicId, assignmentId } = params

  try {
    // Safely parse request body
    let bodyData = {}
    try {
      const text = await request.text()
      if (text.trim()) {
        bodyData = JSON.parse(text)
      }
    } catch (parseError) {
      console.error('Failed to parse request body:', parseError)
      return NextResponse.json({ error: 'Invalid JSON in request body' }, { status: 400 })
    }

    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const queryString = searchParams.toString()

    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/${id}/reprocess${queryString ? `?${queryString}` : ''}`

    const response = await fetch(apiUrl, {
      method: 'POST',
      body: JSON.stringify(bodyData),
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    // Check if response has content before parsing
    const responseText = await response.text()

    let data = {}
    if (responseText.trim()) {
      try {
        data = JSON.parse(responseText)
      } catch (parseError) {
        console.error('Failed to parse API response:', parseError)
        console.error('Response text:', responseText)

        if (!response.ok) {
          return NextResponse.json(
            { error: `API request failed with status ${response.status}` },
            { status: response.status }
          )
        }

        return NextResponse.json({ error: 'Invalid JSON response from API' }, { status: 502 })
      }
    }

    if (!response.ok) {
      const errorText = await response.text()
      try {
        const errorJson = JSON.parse(errorText)
        throw new Error(errorJson.error || `Request failed with status ${response.status}`)
      } catch (e) {
        throw new Error(`Request failed with status ${response.status}: ${errorText}`)
      }
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in POST handler:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
