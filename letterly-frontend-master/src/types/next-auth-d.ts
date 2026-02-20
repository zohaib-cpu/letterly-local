import { API_USER_TYPE } from '@/data/user-type'
import { DefaultUser } from 'next-auth'

declare module 'next-auth/' {
  interface Token {
    name: string
    email: string
    sub: string
    accessToken: string
    idToken: string
    refreshToken: string
    organization: string
    userType: API_USER_TYPE
    accessTokenExpires: number
    iat: number
    exp: number
    jti: string
    error: Error
    newPasswordRequired?: boolean
  }
  interface Session {
    user: {
      name: string
      email: string
      image: any
    }
    accessToken?: string
    idToken?: string
    refreshToken?: string
    organization: string
    error?: string
    userType: API_USER_TYPE
    accessTokenExpires: number
  }

  interface User extends DefaultUser {
    accessToken?: string
    newPasswordRequired?: boolean
    idToken?: string
    refreshToken?: string
    organization: string
    userType: string
  }
}

declare module 'next-auth/jwt' {
  interface JWT {
    accessToken?: string
    idToken?: string
    refreshToken?: string
    organization: string
    userType: string
    newPasswordRequired?: boolean
  }
}
