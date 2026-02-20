import { NextRequest, NextResponse } from 'next/server'
import { getSession } from 'lib/auth'
import * as process from 'node:process'

export async function GET(_: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const response = await fetch(`${process.env.API_URL}/${organization}/profile/bookmarks`, {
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

export async function POST(request: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const bodyData = await request.json()

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const response = await fetch(`${process.env.API_URL}/${organization}/profile/bookmarks`, {
      method: 'POST',
      body: JSON.stringify(bodyData),
      headers: {
        'Content-Type': 'application/json',
        Accept: '*/*',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    const data = await response.json()

    if (!response.ok) {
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

export async function PATCH(
  request: NextRequest,
  { params }: { params: { organization: string } }
) {
  const { organization } = params
  const { bookmarkFolderName, parentId } = await request.json()

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const response = await fetch(
      `${process.env.API_URL}/${organization}/profile/bookmark-folders`,
      {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          Accept: '*/*',
          'x-lang': 'en',
          Authorization: `Bearer ${session.accessToken}`
        },
        body: JSON.stringify({ bookmarkFolderName, parentId })
      }
    )

    const data = await response.json()

    if (!response.ok) {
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
