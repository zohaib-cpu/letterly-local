import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { userTypeToRoute } from '@/utils/user-type-by-route'
import { URL_PARAMS } from '@/data/url-params'
import { env } from 'process'

export async function GET(req: NextRequest, { params }: { params: { organization: string } }) {
  const { organization } = params
  const token = (await getToken({
    req,
    secret: env.NEXTAUTH_SECRET
  })) as any

  // If user is authenticated, redirect to profile with subscription tab
  if (token && token.userType && token.organization === organization) {
    const userRoute = userTypeToRoute[token.userType as keyof typeof userTypeToRoute]
    const profileUrl = `/${organization}${userRoute}/profile?${URL_PARAMS.ACTIVE_TAB}=subscription`
    return NextResponse.redirect(new URL(profileUrl, req.url))
  }

  // If not authenticated, redirect to login with callback URL pointing to profile with subscription tab
  const callbackUrl = `/${organization}/student/profile?${URL_PARAMS.ACTIVE_TAB}=subscription`
  const loginUrl = `/${organization}/login?callbackUrl=${encodeURIComponent(callbackUrl)}`
  return NextResponse.redirect(new URL(loginUrl, req.url))
}
