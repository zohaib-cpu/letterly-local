import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'
import { HEADERS } from '@/data/headers'

export async function DELETE(
  request: NextRequest,
  { params }: { params: { organization: string; subscriptionId: string } }
) {
  const { organization, subscriptionId } = params
  const studentId = request.headers.get(HEADERS.X_PARENT_STUDENT_ID)

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    // Parse request body, default to empty object if not present
    let body: { cancelAtPeriodEnd?: boolean } = {}
    try {
      const contentType = request.headers.get('content-type')
      if (contentType?.includes('application/json')) {
        body = await request.json()
      }
    } catch (parseError) {
      // If body parsing fails, use default empty object
      // This is fine - the backend will use default value
      body = {}
    }

    const apiUrl = `${process.env.API_URL}/${organization}/payments/subscriptions/${subscriptionId}`

    const response = await fetch(apiUrl, {
      method: 'DELETE',
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`,
        ...(studentId && { [HEADERS.X_PARENT_STUDENT_ID]: studentId })
      },
      body: JSON.stringify(body)
    })

    const data = await response.json()

    if (!response.ok) {
      return NextResponse.json(
        { error: data.message || data.error || 'Failed to cancel subscription' },
        { status: response.status }
      )
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in cancel subscription API route:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
