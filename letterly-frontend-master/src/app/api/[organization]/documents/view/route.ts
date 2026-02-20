import { getSession } from 'lib/auth'
import { NextRequest } from 'next/server'

export async function GET(request: NextRequest) {
  try {
    const session = await getSession()

    if (!session) {
      return new Response(JSON.stringify({ error: 'Unauthorized' }), {
        status: 401,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const documentUrl = request.nextUrl.searchParams.get('url')

    if (!documentUrl) {
      return new Response(JSON.stringify({ error: 'Document URL is required' }), {
        status: 400,
        headers: { 'Content-Type': 'application/json' }
      })
    }

    const apiUrl = `${process.env.API_URL}/${documentUrl}`

    const requestHeaders = new Headers({
      Authorization: `Bearer ${session.accessToken}`,
      'x-lang': 'en',
      Accept: '*/*'
    })

    if (request.headers.has('Range')) {
      requestHeaders.set('Range', request.headers.get('Range') || '')
    }

    const controller = new AbortController()
    const timeoutId = setTimeout(() => controller.abort(), 30000)

    try {
      const response = await fetch(apiUrl, {
        headers: requestHeaders,
        signal: controller.signal
      })

      clearTimeout(timeoutId)

      if (!response.ok) {
        if (response.status === 403) {
          return new Response(
            JSON.stringify({
              error: 'You do not have permission to access this document'
            }),
            {
              status: 403,
              headers: { 'Content-Type': 'application/json' }
            }
          )
        }

        if (response.status === 404) {
          return new Response(
            JSON.stringify({
              error: 'Document not found'
            }),
            {
              status: 404,
              headers: { 'Content-Type': 'application/json' }
            }
          )
        }

        let errorMessage = `API request failed with status ${response.status}`
        try {
          const errorData = await response.json().catch(() => null)
          errorMessage = errorData?.error || errorMessage
        } catch {
          //
        }

        throw new Error(errorMessage)
      }

      const responseHeaders = new Headers()

      const headersToForward = [
        'content-type',
        'content-length',
        'accept-ranges',
        'last-modified',
        'etag',
        'content-range'
      ]

      headersToForward.forEach((header) => {
        const value = response.headers.get(header)
        if (value) {
          responseHeaders.set(header, value)
        }
      })

      responseHeaders.set('Content-Disposition', 'inline')
      responseHeaders.set('X-Content-Type-Options', 'nosniff')
      responseHeaders.set('Cache-Control', 'public, max-age=3600')

      if (!responseHeaders.has('content-type')) {
        responseHeaders.set('Content-Type', 'application/octet-stream')
      }

      return new Response(response.body, {
        headers: responseHeaders,
        status: response.status
      })
    } finally {
      clearTimeout(timeoutId)
    }
  } catch (error) {
    console.error('Error viewing document:', error)

    const isKnownError = error instanceof Error
    const isAbortError = error instanceof DOMException && error.name === 'AbortError'

    if (isAbortError) {
      return new Response(
        JSON.stringify({
          error: 'Request timed out',
          code: 'DOCUMENT_VIEW_TIMEOUT'
        }),
        {
          status: 504,
          headers: { 'Content-Type': 'application/json' }
        }
      )
    }

    return new Response(
      JSON.stringify({
        error: isKnownError ? error.message : 'An unexpected error occurred',
        code: 'DOCUMENT_VIEW_ERROR'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
}
