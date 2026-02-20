import { NextRequest, NextResponse } from 'next/server'
import process from 'node:process'
import { HEADERS } from '../../../../../data/headers'
import { getSession } from '../../../../../lib/auth'

// TODO: sometimes this is courseID and sometimes is studentID
export async function DELETE(
  request: NextRequest,
  { params }: { params: { organization: string; courseId: string } }
) {
  const { organization, courseId } = params
  const studentId = request.headers.get(HEADERS.X_PARENT_STUDENT_ID)

  const session = await getSession()

  if (!session) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
  }

  try {
    const url = `${process.env.API_URL}/${organization}/user-courses/${courseId}`

    const response = await fetch(url, {
      method: 'DELETE',
      headers: {
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`,
        ...(studentId && { [HEADERS.X_PARENT_STUDENT_ID]: studentId })
      }
    })

    return NextResponse.json(response)
  } catch (error) {
    console.error('Error caught:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
