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

    const formData = await request.formData()

    const searchParams = request.nextUrl.searchParams
    const queryString = searchParams.toString()

    const apiUrl = `${process.env.API_URL}/${organization}/classes/${classId}/class-topics/${classTopicId}/assignments/${assignmentId}/submissions/update${queryString ? `?${queryString}` : ''}`

    const response = await fetch(apiUrl, {
      method: 'PATCH',
      body: formData,
      headers: {
        Accept: 'application/json',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      let errorMessage = `Request failed with status ${response.status}`

      try {
        const errorJson = JSON.parse(errorText)
        // Prefer user-friendly message field over error field
        errorMessage = errorJson.message || errorJson.error || errorMessage
      } catch (e) {
        // If JSON parsing fails, try to extract message from the text
        try {
          const jsonMatch = errorText.match(/"message"\s*:\s*"([^"]+)"/)
          if (jsonMatch && jsonMatch[1]) {
            errorMessage = jsonMatch[1]
          }
        } catch {
          // Keep default error message
        }
      }

      return NextResponse.json(
        { error: errorMessage, message: errorMessage },
        { status: response.status }
      )
    }

    const data = await response.json()

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in PATCH handler:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
