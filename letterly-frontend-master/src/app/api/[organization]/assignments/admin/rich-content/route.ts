import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'

export async function GET(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const url = request.nextUrl

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Extract query parameters
    const searchParams = url.searchParams
    const limit = parseInt(searchParams.get('limit') || '20')
    const studentId = searchParams.get('studentId')
    const submissionType = searchParams.get('type')
    const withHighlights = searchParams.get('withHighlights') === 'true'
    const recent = searchParams.get('recent') === 'true'
    const mode = searchParams.get('mode') || 'assignments'

    // Forward to backend with all parameters
    const backendUrl = new URL(
      `${process.env.API_URL}/${organization}/assignments/admin/rich-content`
    )

    // Add query parameters
    backendUrl.searchParams.set('limit', limit.toString())
    if (studentId) backendUrl.searchParams.set('studentId', studentId)
    if (submissionType) backendUrl.searchParams.set('type', submissionType)
    if (withHighlights) backendUrl.searchParams.set('withHighlights', 'true')
    if (recent) backendUrl.searchParams.set('recent', 'true')
    backendUrl.searchParams.set('mode', mode)

    const response = await fetch(backendUrl.toString(), {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    const data = await response.json()

    if (!response.ok) {
      console.error('❌ Backend error:', { status: response.status, error: data })
      return NextResponse.json(
        { error: data.message || 'Backend error' },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('❌ API route error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
