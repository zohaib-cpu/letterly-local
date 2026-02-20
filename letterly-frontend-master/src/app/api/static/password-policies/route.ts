import { NextRequest, NextResponse } from 'next/server'
import * as process from 'node:process'
export const dynamic = 'force-dynamic'

export async function GET(_: NextRequest) {
  try {
    const apiUrl = new URL(`${process.env.API_URL}/static/password-policies`)

    const response = await fetch(apiUrl, {
      method: 'GET',
      headers: {
        accept: 'application/json',
        'x-lang': 'en'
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
