import { getSession } from '@/lib/auth'
import { revalidatePath } from 'next/cache'
import { NextRequest, NextResponse } from 'next/server'

export async function PATCH(
  request: NextRequest,
  {
    params
  }: {
    params: { id: number }
  }
) {
  const { id } = params

  try {
    const session = await getSession()

    if (!session) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const formData = await request.formData()

    const apiUrl = `${process.env.API_URL}/letterly-administrator/organizations/super-admin/${id}`

    const response = await fetch(apiUrl, {
      method: 'PATCH',
      body: formData,
      headers: {
        Accept: 'application/json',
        'x-lang': 'en',
        Authorization: `Bearer ${session.accessToken}`
      }
    })

    if (!response.ok) {
      const errorText = await response.text()
      try {
        const errorJson = JSON.parse(errorText)
        throw new Error(errorJson.error || `Request failed with status ${response.status}`)
      } catch (e) {
        throw new Error(`Request failed with status ${response.status}: ${errorText}`)
      }
    }

    const data = await response.json()

    if (data.organizationShortName) {
      revalidatePath(`/api/${data.organizationShortName}/configuration`)
    }

    return NextResponse.json(data)
  } catch (error) {
    console.error('Error in POST handler:', error)
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    )
  }
}
