import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'

export async function GET(
  _: NextRequest,
  { params }: { params: { organization: string; id: number } }
) {
  const { organization, id } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const apiUrl = `${process.env.API_URL}/${organization}/documents/direct/${id}`

    const response = await fetch(apiUrl, {
      headers: {
        Authorization: `Bearer ${session.accessToken}`,
        'x-lang': 'en',
        Accept: 'image/*,*/*'
      }
    })

    if (!response.ok) {
      const errorData = await response.json().catch(() => null)

      if (response.status === 403) {
        return NextResponse.json(
          {
            error: errorData?.error || 'You do not have permission to access this document',
            details: errorData
          },
          { status: 403 }
        )
      }

      if (response.status === 404) {
        return NextResponse.json(
          {
            error: errorData?.error || 'Document not found',
            details: errorData
          },
          { status: 404 }
        )
      }

      throw new Error(errorData?.error || `API request failed with status ${response.status}`)
    }

    const blob = await response.blob()
    const headers = new Headers()

    response.headers.forEach((value, key) => {
      headers.set(key, value)
    })

    headers.set('Content-Type', response.headers.get('Content-Type') || 'application/octet-stream')

    const contentDisposition = response.headers.get('content-disposition')
    if (contentDisposition) {
      headers.set('Content-Disposition', contentDisposition)
    }

    headers.set('Cache-Control', 'public, max-age=31536000, immutable')
    headers.set('Expires', new Date(Date.now() + 31536000000).toUTCString())

    const etag = response.headers.get('etag')
    if (etag) {
      headers.set('ETag', etag)
    }

    return new NextResponse(blob, {
      status: 200,
      headers,
      statusText: 'OK'
    })
  } catch (error) {
    console.error('Error viewing document:', error)

    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : 'An unexpected error occurred'
      },
      { status: 500 }
    )
  }
}
