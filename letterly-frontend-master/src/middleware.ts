import { API_USER_TYPE } from 'data/user-type'
import { NextRequest, NextResponse } from 'next/server'
import { getToken } from 'next-auth/jwt'
import { userTypeToRoute } from 'utils/user-type-by-route'
import { Routes } from './data/routes'

import { env } from 'process'
import { Token } from 'next-auth'
import { URL_PARAMS } from '@/data/url-params'

// Only used for createRedirectUrl base; never use as organization (would produce /http:/localhost:3000/login)

const isSpecialPath = (pathname: string, req?: NextRequest): boolean => {
  if (
    pathname.includes('mockServiceWorker') ||
    pathname.endsWith(Routes.LOST_PASSWORD) ||
    pathname.includes('/error-monitoring') ||
    pathname.endsWith(Routes.SUBSCRIBE) ||
    pathname.endsWith('/subscription')
  ) {
    return true
  }

  // Check whether RESET_PASSWORD route has params
  if (pathname.endsWith(Routes.RESET_PASSWORD) && req) {
    const { searchParams } = req.nextUrl
    const confirmationCode = searchParams.get(URL_PARAMS.CONFIRMATION_CODE)
    const user = searchParams.get(URL_PARAMS.USER)

    return !!confirmationCode && !!user
  }

  return false
}

const isUnauthenticatedPath = (pathname: string): boolean =>
  pathname.endsWith(Routes.SIGN_UP_STUDENT) ||
  pathname.endsWith(Routes.SIGN_UP_COACH) ||
  pathname.endsWith(Routes.SIGN_UP_PARENT) ||
  pathname.endsWith(Routes.SIGN_UP_ADMIN) ||
  pathname.endsWith(Routes.LOGIN) ||
  pathname.endsWith(Routes.CONFIRM_ACCOUNT) ||
  pathname.endsWith(Routes.ACCESS_RESTRICTED)

const isNewPasswordPath = (pathname: string): boolean => pathname.endsWith(Routes.NEW_PASSWORD)

const createRedirectUrl = (path: string, baseUrl: string): URL => new URL(path, baseUrl)

const isLetterlyAdministrator = (userType: API_USER_TYPE): boolean =>
  Number(userType) === API_USER_TYPE.LETTERLY_ADMINISTRATOR

const isCoach = (userType: API_USER_TYPE): boolean => Number(userType) === API_USER_TYPE.COACH
const isParent = (userType: API_USER_TYPE): boolean => Number(userType) === API_USER_TYPE.PARENT

const isLetterlyAdministratorPath = (pathname: string): boolean =>
  pathname.startsWith(Routes.LETTERLY_ADMINISTRATOR_DASHBOARD)

const handleUnauthenticated = (
  pathname: string,
  req: NextRequest,
  organization?: string
): NextResponse | null => {
  // Confirm account && New password required routes can be only accessed with session
  if (pathname.endsWith(Routes.CONFIRM_ACCOUNT) || pathname.endsWith(Routes.NEW_PASSWORD)) {
    const restrictedPath = organization ? `/${organization}${Routes.ACCESS_RESTRICTED}` : Routes.ACCESS_RESTRICTED
    return NextResponse.redirect(createRedirectUrl(restrictedPath, req.url))
  }

  if (!isUnauthenticatedPath(pathname)) {
    const response = NextResponse.next()
    response.cookies.delete('next-auth.session-token')

    // Path-only: never use full URL as path (would double to /http:/localhost:3000/login)
    const path = organization ? `/${organization}${Routes.LOGIN}` : Routes.LOGIN
    return NextResponse.redirect(createRedirectUrl(path, req.url))
  }

  return null
}

const handleNewPasswordRequired = (
  token: Token,
  pathname: string,
  req: NextRequest
): NextResponse | null => {
  if (isNewPasswordPath(pathname)) {
    return null
  }

  if (isUnauthenticatedPath(pathname)) {
    const response = NextResponse.next()
    response.cookies.delete('next-auth.session-token')
    return response
  }

  return NextResponse.redirect(
    createRedirectUrl(`/${token.organization}${Routes.NEW_PASSWORD}`, req.url)
  )
}
const handleAuthenticated = (
  token: Token,
  pathname: string,
  urlSegments: string[],
  req: NextRequest,
  organization?: string
): NextResponse | null => {
  if (token.error) {
    return handleUnauthenticated(pathname, req, organization)
  }

  const userType = token.userType
  const userRoute = userTypeToRoute[userType]
  const letterlyAdministratorUser = isLetterlyAdministrator(userType)
  const state = req.nextUrl.searchParams.get('state')

  if (letterlyAdministratorUser) {
    if (pathname.endsWith(Routes.LOGIN)) {
      const url = createRedirectUrl(
        `${Routes.LETTERLY_ADMINISTRATOR_DASHBOARD}/${organization}`,
        req.url
      )
      if (state) url.searchParams.set('state', state)
      return NextResponse.redirect(url)
    }

    if (!isLetterlyAdministratorPath(pathname)) {
      const url = createRedirectUrl(
        `${Routes.LETTERLY_ADMINISTRATOR_DASHBOARD}/${organization}`,
        req.url
      )
      if (state) url.searchParams.set('state', state)
      return NextResponse.redirect(url)
    }

    return null
  }

  // Allowed path are all paths with userType in it || confirm account route || subscription routes
  // Check if pathname contains subscription routes (e.g., /{org}/subscription/success or /{org}/subscription/cancel)
  // Note: /subscribe is handled as a special path, not here, so the route handler can manage both auth and unauth cases
  const isSubscriptionRoute =
    pathname.includes('/subscription/success') || pathname.includes('/subscription/cancel')

  const isAllowedPath =
    (urlSegments.length > 1 && urlSegments[1] === userRoute.slice(1)) ||
    pathname.endsWith(Routes.CONFIRM_ACCOUNT) ||
    isSubscriptionRoute

  if (pathname.endsWith(Routes.LOGIN)) {
    // Check for callbackUrl parameter first - if present, redirect to it
    const callbackUrl = req.nextUrl.searchParams.get('callbackUrl')
    if (callbackUrl) {
      const url = createRedirectUrl(callbackUrl, req.url)
      if (state) url.searchParams.set('state', state)
      return NextResponse.redirect(url)
    }

    if (isCoach(userType)) {
      const url = createRedirectUrl(
        `/${token.organization}${userRoute}?${URL_PARAMS.ASSIGNMENT_STATUS}`,
        req.url
      )
      if (state) url.searchParams.set('state', state)
      return NextResponse.redirect(url)
    }

    if (isParent(userType)) {
      const url = createRedirectUrl(
        `/${token.organization}${userRoute}/profile?${URL_PARAMS.ACTIVE_TAB}=${URL_PARAMS.STUDENTS}`,
        req.url
      )
      if (state) url.searchParams.set('state', state)
      return NextResponse.redirect(url)
    }

    const url = createRedirectUrl(`/${token.organization}${userRoute}`, req.url)
    if (state) url.searchParams.set('state', state)
    return NextResponse.redirect(url)
  }

  if (!isAllowedPath || organization !== token.organization) {
    if (isCoach(userType)) {
      const url = createRedirectUrl(
        `/${token.organization}${userRoute}?${URL_PARAMS.ASSIGNMENT_STATUS}`,
        req.url
      )
      if (state) url.searchParams.set('state', state)
      return NextResponse.redirect(url)
    }

    const url = createRedirectUrl(`/${token.organization}${userRoute}`, req.url)
    if (state) url.searchParams.set('state', state)
    return NextResponse.redirect(url)
  }

  return null
}

export async function middleware(req: NextRequest) {
  const { pathname } = req.nextUrl
  
  // Health check endpoint should bypass all middleware
  if (pathname === '/health') {
    return NextResponse.next()
  }
  
  const urlSegments = pathname.split('/').filter((segment) => segment !== '')
  // First segment is organization slug only; never use NEXT_BASE_URL here (would become /http:/localhost:3000/login)
  const firstSegment = urlSegments[0]
  const organization =
    !firstSegment ? undefined : firstSegment === 'letterly-administrator' ? undefined : firstSegment

  if (isSpecialPath(pathname, req)) {
    return NextResponse.next()
  }

  const token = (await getToken({
    req,
    secret: env.NEXTAUTH_SECRET
  })) as Token | null

  if (!token) {
    const response = handleUnauthenticated(pathname, req, organization)
    if (response) return response
  } else if (token.newPasswordRequired) {
    const response = handleNewPasswordRequired(token, pathname, req)
    if (response) return response
  } else if (token.userType && token.organization) {
    const response = handleAuthenticated(token, pathname, urlSegments, req, organization)
    if (response) return response
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon|assets|robots.txt|health|.*\\.png$|.*\\.svg$).*)']
}
