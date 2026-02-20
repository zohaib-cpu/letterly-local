// API Proxy for SQL Interface
// Forwards SQL requests from frontend to backend with proper authentication

import { NextApiRequest, NextApiResponse } from 'next'
import { getToken } from 'next-auth/jwt'

const BACKEND_URL = process.env.API_URL || 'http://localhost:3001'

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { organization, slug } = req.query

  if (!organization || !slug) {
    return res.status(400).json({ error: 'Missing organization or endpoint' })
  }

  // Get the JWT token from the request
  const token = await getToken({ req })

  if (!token) {
    return res.status(401).json({ error: 'Unauthorized' })
  }

  // Construct the backend URL
  const endpoint = Array.isArray(slug) ? slug.join('/') : slug
  const backendUrl = `${BACKEND_URL}/${organization}/sql/${endpoint}`

  console.log(`[FRONTEND] 🔍 SQL API proxy forwarding: ${req.method} ${backendUrl}`)

  try {
    // Forward the request to the backend
    const response = await fetch(backendUrl, {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.accessToken}`,
        // Forward any additional headers
        ...Object.keys(req.headers)
          .filter((key) => !['host', 'content-length'].includes(key.toLowerCase()))
          .reduce(
            (acc, key) => {
              acc[key] = req.headers[key] as string
              return acc
            },
            {} as Record<string, string>
          )
      },
      body: req.method !== 'GET' ? JSON.stringify(req.body) : undefined
    })

    const data = await response.json()

    console.log(`[FRONTEND] 📊 SQL API proxy response: ${response.status}`)

    // Forward the response status and data
    res.status(response.status).json(data)
  } catch (error) {
    console.error('[FRONTEND ERROR] ❌ SQL API proxy error:', error)
    res.status(500).json({
      error: 'Internal server error',
      message: error instanceof Error ? error.message : 'Unknown error'
    })
  }
}
