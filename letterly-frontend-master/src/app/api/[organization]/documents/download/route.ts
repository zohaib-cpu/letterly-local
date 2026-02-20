// internal route for handle download documents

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
    const filename = request.nextUrl.searchParams.get('filename')

    if (!documentUrl || !filename) {
      return new Response(JSON.stringify({ error: 'Document URL and filename are required' }), {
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

      if (!response.ok && response.status !== 206) {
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

      if (!responseHeaders.has('content-type')) {
        responseHeaders.set(
          'Content-Type',
          response.headers.get('content-type') || 'application/octet-stream'
        )
      }

      if (!responseHeaders.has('accept-ranges')) {
        responseHeaders.set('Accept-Ranges', 'bytes')
      }

      responseHeaders.set(
        'Content-Disposition',
        `attachment; filename="${encodeURIComponent(filename)}"`
      )
      responseHeaders.set('X-Content-Type-Options', 'nosniff')

      return new Response(response.body, {
        headers: responseHeaders,
        status: response.status
      })
    } finally {
      clearTimeout(timeoutId)
    }
  } catch (error) {
    console.error('Error downloading document:', error)

    const isKnownError = error instanceof Error
    const isAbortError = error instanceof DOMException && error.name === 'AbortError'

    if (isAbortError) {
      return new Response(
        JSON.stringify({
          error: 'Download timed out',
          code: 'DOCUMENT_DOWNLOAD_TIMEOUT'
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
        code: 'DOCUMENT_DOWNLOAD_ERROR'
      }),
      {
        status: 500,
        headers: { 'Content-Type': 'application/json' }
      }
    )
  }
}
