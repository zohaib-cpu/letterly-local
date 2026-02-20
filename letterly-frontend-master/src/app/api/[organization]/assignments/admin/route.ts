import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'

export async function GET(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const searchParams = request.nextUrl.searchParams
    const queryString = searchParams.toString()

    const apiUrl = `${process.env.API_URL}/${organization}/assignments/admin${queryString ? `?${queryString}` : ''}`

    console.log('🔍 Admin assignments API route called:', {
      organization,
      queryString,
      apiUrl,
      hasSession: !!session
    })

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    const data = await response.json()

    console.log('📊 Backend response:', {
      status: response.status,
      ok: response.ok,
      dataType: typeof data,
      hasData: !!data
    })

    if (!response.ok) {
      console.error('❌ Backend error:', { status: response.status, error: data })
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
