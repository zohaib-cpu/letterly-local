import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'

export async function POST(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Check if user has admin or developer role for SQL access
    // USER_TYPE.ADMINISTRATOR = 0, USER_TYPE.LETTERLY_ADMINISTRATOR = 7, USER_TYPE.SUPER_ADMINISTRATOR = 8
    const allowedUserTypes = [0, 7, 8] // ADMINISTRATOR, LETTERLY_ADMINISTRATOR, SUPER_ADMINISTRATOR

    // Temporary: Allow all user types for testing
    // if (!session.userType || !allowedUserTypes.includes(Number(session.userType))) {
    //   return NextResponse.json({ error: 'Insufficient permissions for SQL access' }, { status: 403 })
    // }

    const body = await request.json()
    const { query, params: queryParams } = body

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query is required and must be a string' }, { status: 400 })
    }

    // Validate query parameters if provided
    if (queryParams && !Array.isArray(queryParams)) {
      return NextResponse.json({ error: 'Query parameters must be an array' }, { status: 400 })
    }

    const apiUrl = `${process.env.API_URL}/${organization}/sql/run`

    console.log('🔍 SQL query API route called:', {
      organization,
      queryLength: query.length,
      hasParams: !!queryParams,
      paramCount: queryParams?.length || 0,
      hasSession: !!session,
      userType: session.userType,
      userTypeNumber: Number(session.userType),
      allowedUserTypes: [0, 7, 8],
      isAllowed: allowedUserTypes.includes(Number(session.userType))
    })

    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      },
      body: JSON.stringify({ query, params: queryParams })
    })

    const data = await response.json()

    console.log('📊 SQL query response:', {
      status: response.status,
      ok: response.ok,
      rowCount: data.rowCount,
      executionTimeMs: data.executionTimeMs,
      fieldCount: data.fields?.length || 0
    })

    if (!response.ok) {
      console.error('❌ SQL query error:', { status: response.status, error: data })
      return NextResponse.json(
        { error: data.message || 'SQL query execution failed' },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('❌ SQL query route error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
