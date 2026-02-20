import { JWT } from 'next-auth/jwt'
import * as process from 'node:process'

import {
  CognitoUserSession,
  AuthenticationDetails,
  CognitoUser,
  CognitoUserPool,
  CognitoRefreshToken
} from 'amazon-cognito-identity-js'
import { getServerSession, NextAuthOptions, Session } from 'next-auth'
import CognitoProvider from 'next-auth/providers/cognito'
import CredentialsProvider from 'next-auth/providers/credentials'
import { decodeJwt } from '../utils/decode-jwt'

let _userPool: CognitoUserPool | null = null

/** Lazy Cognito UserPool so the app can load when Cognito env vars are not set (e.g. local dev). */
function getCognitoUserPool(): CognitoUserPool | null {
  if (_userPool) return _userPool
  const poolId = process.env.AMAZON_COGNITO_USER_POOL_ID
  const clientId = process.env.AMAZON_COGNITO_CLIENT_ID
  if (!poolId || !clientId) return null
  _userPool = new CognitoUserPool({ UserPoolId: poolId, ClientId: clientId })
  return _userPool
}

const REFRESH_BUFFER_SECONDS = 300

async function refreshCognitoToken(token: JWT) {
  const pool = getCognitoUserPool()
  if (!pool) return { ...token, error: 'RefreshAccessTokenError' as const, accessTokenExpires: 0 }
  try {
    const cognitoUser = new CognitoUser({
      Username: token.email as string,
      Pool: pool
    })

    const refreshToken = new CognitoRefreshToken({
      RefreshToken: token.refreshToken as string
    })

    const session: CognitoUserSession = await new Promise((resolve, reject) => {
      cognitoUser.refreshSession(refreshToken, (err, session) => {
        if (err) {
          reject(err)
        } else {
          resolve(session)
        }
      })
    })

    const newAccessToken = session.getAccessToken().getJwtToken()
    const decodedToken = decodeJwt(newAccessToken)

    return {
      ...token,
      accessToken: newAccessToken,
      idToken: session.getIdToken().getJwtToken(),
      refreshToken: session.getRefreshToken().getToken(),
      accessTokenExpires: decodedToken.exp,
      error: undefined
    }
  } catch (error) {
    console.error('Error refreshing token:', error)
    return {
      ...token,
      error: 'RefreshAccessTokenError',
      accessTokenExpires: 0
    }
  }
}

function shouldRefreshToken(token: JWT): boolean {
  if (token.newPasswordRequired) return false

  if (!token.accessToken) {
    return !token.newPasswordRequired
  }

  try {
    const decodedToken = decodeJwt(token.accessToken as string)
    const timeInSeconds = Math.floor(Date.now() / 1000)

    return decodedToken.exp ? timeInSeconds >= decodedToken.exp - REFRESH_BUFFER_SECONDS : true
  } catch (error) {
    console.error('Error checking token expiration:', error)
    return true
  }
}

export const getAuthOptions = (params?: { state?: string }) => {
  console.log('params', params)

  const state = params?.state

  const authOptions: NextAuthOptions = {
    session: {
      strategy: 'jwt',
      maxAge: 24 * 60 * 60 // 1 day
    },
    pages: {
      signIn: '/login',
      error: '/login'
    },
    providers: [
      CognitoProvider({
        clientId: process.env.AMAZON_COGNITO_CLIENT_ID!,
        clientSecret: null as unknown as string,
        issuer: process.env.AMAZON_COGNITO_ISSUER,
        checks: ['state', 'nonce'],
        client: {
          token_endpoint_auth_method: 'none'
        },
        idToken: true,
        authorization: {
          url: `${process.env.AMAZON_COGNITO_DOMAIN_URL}/oauth2/authorize`,
          params: {
            state,
            response_type: 'code',
            identity_provider: 'Google',
            scope: 'openid email profile aws.cognito.signin.user.admin',
            redirect_uri: `${process.env.NEXTAUTH_URL}/api/auth/callback/cognito`
          }
        },
        profile(profile) {
          return {
            id: profile.sub,
            name: profile.name,
            email: profile.email,
            image: profile.picture,
            organization: profile['custom:org'],
            userType: profile['custom:user_type']
              ? profile['custom:user_type']
              : profile['custom:type']
          }
        }
      }),
      CredentialsProvider({
        id: 'access-code',
        name: 'access-code',
        credentials: {
          username: { label: 'text', type: 'text' },
          email: { label: 'email', type: 'email' },
          code: { label: 'text', type: 'text' },
          organization: { label: 'organization', type: 'text' },
          fingerprint: { label: 'fingerprint', type: 'text' }
        },
        async authorize(credentials, req) {
          if (!credentials) return null
          const pool = getCognitoUserPool()
          if (!pool) return null

          return new Promise((resolve, reject) => {
            const user = new CognitoUser({
              Username: credentials.username,
              Pool: pool
            })

            const fingerprint = credentials.fingerprint || ''
            const xForwardedFor = req?.headers?.['x-forwarded-for'] || ''

            const clientMetadata: Record<string, string> = {
              organization: credentials.organization || 'letterly'
            }

            if (fingerprint) {
              clientMetadata.fingerprint = fingerprint
            }

            if (typeof xForwardedFor === 'string' && xForwardedFor) {
              clientMetadata.originalIp = xForwardedFor
            }

            const authDetails = new AuthenticationDetails({
              Username: credentials.username,
              ClientMetadata: clientMetadata
            })

            user.initiateAuth(authDetails, {
              onSuccess: (session) => {
                // @ts-expect-error Allowed due to custom challenge
                resolve({
                  id: session.getAccessToken().getJwtToken(),
                  name: credentials.username,
                  email: credentials.username
                })
              },
              onFailure: (err) => {
                if (err.code === 'ThrottlingException' || err.statusCode === 429) {
                  err.statusCode = 429
                  err.message =
                    'Too many login attempts. Please wait 15 seconds before trying again.'
                }
                reject(new Error(err.message || 'Authentication failed'))
              },
              customChallenge: () => {
                user.sendCustomChallengeAnswer(credentials.code, {
                  onSuccess: (session) => {
                    resolve({
                      id: session.getAccessToken().getJwtToken(),
                      email: session.getIdToken().payload.email,
                      name: credentials.username,
                      idToken: session.getIdToken().getJwtToken(),
                      organization: session.getIdToken().payload['custom:org'],
                      userType: session.getIdToken().payload['custom:user_type']
                        ? session.getIdToken().payload['custom:user_type']
                        : session.getIdToken().payload['custom:type'],
                      accessToken: session.getAccessToken().getJwtToken(),
                      refreshToken: session.getRefreshToken().getToken()
                    })
                  },
                  onFailure: (err) => {
                    // Sprawdzenie, czy błąd jest związany z throttlingiem
                    if (err.code === 'ThrottlingException' || err.statusCode === 429) {
                      err.statusCode = 429
                      err.message =
                        'Too many login attempts. Please wait 15 seconds before trying again.'
                    }
                    reject(new Error(err.message || 'Custom challenge failed'))
                  }
                })
              }
            })
          })
        }
      }),
      CredentialsProvider({
        id: 'credentials',
        name: 'credentials',
        credentials: {
          email: { label: 'text', type: 'text' },
          password: { label: 'password', type: 'password' },
          organization: { label: 'organization', type: 'text' }
        },
        authorize(credentials) {
          if (!credentials) return null
          const pool = getCognitoUserPool()
          if (!pool) return null

          const cognitoUser = new CognitoUser({
            Username: credentials.email,
            Pool: pool
          })

          const authenticationDetails = new AuthenticationDetails({
            Username: credentials.email,
            Password: credentials.password,
            ClientMetadata: {
              organization: credentials.organization || 'letterly'
            }
          })

          return new Promise((resolve, reject) => {
            cognitoUser.authenticateUser(authenticationDetails, {
              onSuccess: (session) => {
                if (session instanceof CognitoUserSession) {
                  const userInfo = {
                    id: session.getIdToken().payload.sub,
                    email: session.getIdToken().payload.email,
                    name: session.getIdToken().payload['cognito:username'],
                    organization: session.getIdToken().payload['custom:org'],
                    userType: session.getIdToken().payload['custom:user_type']
                      ? session.getIdToken().payload['custom:user_type']
                      : session.getIdToken().payload['custom:type'],
                    idToken: session.getIdToken().getJwtToken(),
                    accessToken: session.getAccessToken().getJwtToken(),
                    refreshToken: session.getRefreshToken().getToken()
                  }

                  resolve(userInfo)
                }
              },
              onFailure: (error) => {
                if (error) {
                  reject(error)
                }
              },
              newPasswordRequired: (userAttributes) => {
                const userInfo = {
                  id: credentials.email,
                  email: credentials.email,
                  name: credentials.email,
                  newPasswordRequired: true,
                  organization: userAttributes['custom:org'],
                  userType: userAttributes['custom:user_type']
                    ? userAttributes['custom:user_type']
                    : userAttributes['custom:type']
                }

                resolve(userInfo)
              }
            })
          })
        }
      }),
      CredentialsProvider({
        id: 'new-password',
        name: 'new-password',
        credentials: {
          email: { label: 'text', type: 'text' },
          temporaryPassword: { label: 'password', type: 'password' },
          newPassword: { label: 'password', type: 'password' },
          organization: { label: 'organization', type: 'text' }
        },
        authorize(credentials) {
          if (!credentials) return null
          const pool = getCognitoUserPool()
          if (!pool) return null

          const cognitoUser = new CognitoUser({
            Username: credentials.email,
            Pool: pool
          })

          const authenticationDetails = new AuthenticationDetails({
            Username: credentials.email,
            Password: credentials.temporaryPassword,
            ClientMetadata: {
              organization: credentials.organization || 'letterly'
            }
          })

          return new Promise((resolve, reject) => {
            cognitoUser.authenticateUser(authenticationDetails, {
              onSuccess: () => {
                reject(new Error('Password change not required'))
              },
              onFailure: (error) => {
                reject(error)
              },
              newPasswordRequired: () => {
                cognitoUser.completeNewPasswordChallenge(
                  credentials.newPassword,
                  {},
                  {
                    onSuccess: (session) => {
                      resolve({
                        id: session.getIdToken().payload.sub,
                        email: session.getIdToken().payload.email,
                        name: session.getIdToken().payload['cognito:username'],
                        organization: session.getIdToken().payload['custom:org'],
                        userType: session.getIdToken().payload['custom:user_type']
                          ? session.getIdToken().payload['custom:user_type']
                          : session.getIdToken().payload['custom:type'],
                        idToken: session.getIdToken().getJwtToken(),
                        accessToken: session.getAccessToken().getJwtToken(),
                        refreshToken: session.getRefreshToken().getToken()
                      })
                    },
                    onFailure: (error) => {
                      reject(error)
                    }
                  }
                )
              }
            })
          })
        }
      })
    ],
    callbacks: {
      async jwt({ token, user, account }) {
        if (user) {
          if (account?.type === 'oauth') {
            const decodedToken = decodeJwt(account.access_token!)

            return {
              ...token,
              accessToken: account.access_token,
              idToken: account.id_token,
              refreshToken: account.refresh_token,
              organization: user.organization,
              userType: user.userType,
              accessTokenExpires: decodedToken.exp,
              email: user.email,
              newPasswordRequired: false
            }
          } else {
            if (user.newPasswordRequired) {
              return {
                ...token,
                email: user.email,
                organization: user.organization,
                userType: user.userType,
                newPasswordRequired: true
              }
            }

            const decodedToken = decodeJwt(user.accessToken!)

            return {
              ...token,
              accessToken: user.accessToken,
              idToken: user.idToken,
              refreshToken: user.refreshToken,
              organization: user.organization,
              userType: user.userType,
              accessTokenExpires: decodedToken.exp,
              email: user.email,
              newPasswordRequired: false
            }
          }
        }

        if (token.newPasswordRequired) {
          return token
        }

        if (shouldRefreshToken(token)) {
          const refreshedToken = await refreshCognitoToken(token)

          if (refreshedToken.error) {
            return {
              ...token,
              error: refreshedToken.error
            }
          }

          return refreshedToken
        }

        return token
      },
      async session({ session, token }) {
        return {
          ...session,
          accessToken: token.accessToken,
          idToken: token.idToken,
          refreshToken: token.refreshToken,
          organization: token.organization,
          userType: token.userType,
          accessTokenExpires: token.accessTokenExpires,
          error: token.error,
          newPasswordRequired: token.newPasswordRequired || false,
          user: {
            ...session.user,
            email: token.email
          }
        }
      }
    },
    secret: process.env.NEXTAUTH_SECRET
  }

  return authOptions
}

export function getSession() {
  return getServerSession(getAuthOptions()) as Promise<Session | null>
}
