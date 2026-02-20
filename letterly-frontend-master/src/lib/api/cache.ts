import { cache } from 'react'
import { unstable_cache } from 'next/cache'
import { decodeJwt } from '@/utils/decode-jwt'
import { ApiResponse, serverApi } from './serverApiClient'

type CacheConfig = {
  revalidate?: number
  tags?: string[] | ((...args: any[]) => string[])
  headers?: Record<string, string>
}

const pendingCalls = new Map<string, Promise<any>>()
const MAX_PENDING_CALLS = 1000

const safeCleanup = () => {
  if (pendingCalls.size > MAX_PENDING_CALLS) {
    console.warn(`[createCachedFetch] Emergency cleanup: ${pendingCalls.size} pending calls`)
    pendingCalls.clear()
  }
}

export function createCachedFetch<TResponse, T extends any[]>(
  pathBuilder: (token: string, ...args: T) => string,
  config: CacheConfig = {}
) {
  const { headers = {}, tags = [], revalidate = 2592000 } = config

  return cache(async (token: string, ...args: T): Promise<ApiResponse<TResponse>> => {
    const fullPath = pathBuilder(token, ...args)
    const cacheTags = typeof tags === 'function' ? tags(token, ...args) : tags

    let userKey = 'anonymous'
    if (token) {
      const payload = decodeJwt(token)
      if (payload) {
        userKey = `${payload.sub}-${payload.organization || ''}-${payload.userType || ''}`
      }
    }

    const argsKey = JSON.stringify(args)
    const headersKey = Object.keys(headers).length > 0 ? JSON.stringify(headers) : ''
    const dedupeKey = `${fullPath}-${userKey}-${argsKey}-${headersKey}`
    const cacheKey = `cached-${dedupeKey}`

    const cachedFn = unstable_cache(
      async (): Promise<ApiResponse<TResponse>> => {
        safeCleanup()

        let promise = pendingCalls.get(dedupeKey)

        if (promise) {
          return promise
        }

        promise = serverApi.get<TResponse>(fullPath, token, {
          customHeaders: headers,
          next: { tags: cacheTags }
        })

        pendingCalls.set(dedupeKey, promise)

        promise
          .then((result) => {
            pendingCalls.delete(dedupeKey)
            return result
          })
          .catch((error) => {
            pendingCalls.delete(dedupeKey)
            throw error
          })

        return promise
      },
      [cacheKey],
      { revalidate, tags: cacheTags }
    )

    return cachedFn()
  })
}
