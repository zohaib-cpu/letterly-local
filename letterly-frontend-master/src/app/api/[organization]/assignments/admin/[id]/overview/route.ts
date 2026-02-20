import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'

export async function GET(
  request: NextRequest,
  { params }: { params: { organization: string; id: string } }
) {
  const { organization, id } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Forward optional studentId to preserve student-specific context
    const studentId = request.nextUrl.searchParams.get('studentId')
    const url = new URL(`${process.env.API_URL}/${organization}/assignments/admin/${id}/overview`)
    if (studentId) url.searchParams.set('studentId', studentId)

    const response = await fetch(url.toString(), {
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
      return NextResponse.json({ error: data.message }, { status: response.status })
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
