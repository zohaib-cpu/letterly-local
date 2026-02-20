import { getSession } from 'lib/auth'
import { NextRequest, NextResponse } from 'next/server'
import jwt from 'jsonwebtoken'

export async function POST(
  request: NextRequest,
  { params: { organization } }: { params: { organization: string } }
) {
  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { videoId, options } = await request.json()

    if (!videoId) {
      return NextResponse.json({ error: 'Video ID is required' }, { status: 400 })
    }

    // Fetch Mux signing keys from backend
    const backendUrl = process.env.API_URL || 'http://localhost:3001'
    const signingKeysResponse = await fetch(`${backendUrl}/${organization}/mux/signing-keys`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    if (!signingKeysResponse.ok) {
      return NextResponse.json(
        {
          error: 'Failed to fetch Mux signing keys from backend'
        },
        { status: 500 }
      )
    }

    const { keyId, keySecret } = await signingKeysResponse.json()

    if (!keyId || !keySecret) {
      return NextResponse.json(
        {
          error: 'Mux signing credentials not found in backend'
        },
        { status: 500 }
      )
    }

    // JWT token generation using imported jsonwebtoken
    // The signing key is base64 encoded, so we need to decode it first
    const signingKey = Buffer.from(keySecret, 'base64').toString('utf8')

    // Generate JWT token for playback with correct claims for Mux v12.x
    const playbackToken = jwt.sign(
      {
        sub: videoId,
        aud: 'v', // Changed from 'video' to 'v' for Mux v12.x
        exp: Math.floor(Date.now() / 1000) + (options?.expires || 3600), // Default 1 hour
        ...options
      },
      signingKey,
      {
        algorithm: 'RS256',
        keyid: keyId // Use the keyId fetched from backend
      }
    )

    // Generate JWT token for thumbnail with correct claims for Mux v12.x
    const thumbnailToken = jwt.sign(
      {
        sub: videoId,
        aud: 't', // 't' for thumbnail
        exp: Math.floor(Date.now() / 1000) + (options?.expires || 3600), // Default 1 hour
        ...options
      },
      signingKey,
      {
        algorithm: 'RS256',
        keyid: keyId // Use the keyId fetched from backend
      }
    )

    return NextResponse.json({
      token: playbackToken,
      thumbnailToken: thumbnailToken,
      videoId
    })
  } catch (error: any) {
    console.error('Error generating Mux token:', error)
    return NextResponse.json(
      { error: `Failed to generate playback token: ${error.message}` },
      { status: 500 }
    )
  }
}
