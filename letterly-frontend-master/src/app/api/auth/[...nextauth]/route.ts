import NextAuth from 'next-auth'
import { getAuthOptions } from '@/lib/auth'
import { URL_PARAMS } from '@/data/url-params'

async function handler(req: Request, context: { params: { nextauth: string[] } }) {
  const url = new URL(req.url)
  const state = url.searchParams.get(URL_PARAMS.STATE) || undefined

  const authOptions = getAuthOptions({
    state: state
  })

  const authHandler = NextAuth(authOptions)
  return authHandler(req, context)
}

export { handler as GET, handler as POST }
