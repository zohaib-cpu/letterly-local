import { FALLBACK_ROBOTS_TXT } from '@/data/robots'
import { headers } from 'next/headers'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const headersList = headers()
    const host = headersList.get('host') || ''

    const apiUrl = `${process.env.API_URL}/static/robots?host=${encodeURIComponent(host)}`

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json'
      },
      cache: 'force-cache',
      next: {
        tags: ['robots', `robots-${host}`]
      }
    })

    if (!response.ok) {
      console.error(`API error: ${response.status} ${response.statusText}`)
      return getFallbackRobotsResponse()
    }

    const robotsContent = await response.text()
    const trimmedContent = robotsContent.trim()

    if (!trimmedContent) {
      console.warn('Empty robots.txt content returned from API')
      return getFallbackRobotsResponse()
    }

    const robotsResponse = new NextResponse(trimmedContent)
    robotsResponse.headers.set('Content-Type', 'text/plain')
    robotsResponse.headers.set('Cache-Control', 'public, max-age=3600')

    return robotsResponse
  } catch (error) {
    console.error('Error fetching robots.txt:', error)
    return getFallbackRobotsResponse()
  }
}

function getFallbackRobotsResponse(): NextResponse {
  const response = new NextResponse(FALLBACK_ROBOTS_TXT)
  response.headers.set('Content-Type', 'text/plain')
  response.headers.set('Cache-Control', 'public, max-age=300')
  return response
}
