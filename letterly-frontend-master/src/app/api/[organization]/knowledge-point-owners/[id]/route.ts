import { getSession } from '@/lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function DELETE(
  _: NextRequest,
  { params }: { params: { organization: string; id: number } }
) {
  const { organization, id } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const response = await fetch(
      `${process.env.API_URL}/${organization}/knowledge-point-owners/${id}`,
      {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
          'x-lang': 'en',
          Authorization: `Bearer ${session.accessToken}`
        }
      }
    )

    return NextResponse.json(response)
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: error instanceof Response ? error.status : 500 }
    )
  }
}
