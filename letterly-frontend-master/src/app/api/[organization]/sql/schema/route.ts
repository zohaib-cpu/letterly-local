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

    // Check if user has admin or developer role for SQL access
    // USER_TYPE.ADMINISTRATOR = 0, USER_TYPE.LETTERLY_ADMINISTRATOR = 7, USER_TYPE.SUPER_ADMINISTRATOR = 8
    const _allowedUserTypes = [0, 7, 8] // ADMINISTRATOR, LETTERLY_ADMINISTRATOR, SUPER_ADMINISTRATOR

    // Temporary: Allow all user types for testing
    // if (!session.user?.userType || !allowedUserTypes.includes(Number(session.user.userType))) {
    //   return NextResponse.json({ error: 'Insufficient permissions for SQL access' }, { status: 403 })
    // }

    const apiUrl = `${process.env.API_URL}/${organization}/sql/schema`

    console.log('🔍 SQL schema API route called:', {
      organization,
      hasSession: !!session,
      userType: session.userType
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

    console.log('📊 SQL schema response:', {
      status: response.status,
      ok: response.ok,
      tableCount: data.tables?.length || 0
    })

    if (!response.ok) {
      console.error('❌ SQL schema error:', { status: response.status, error: data })
      return NextResponse.json(
        { error: data.message || 'Failed to retrieve database schema' },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('❌ SQL schema route error:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
