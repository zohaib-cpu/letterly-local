export type FetchOptions = RequestInit & {
  cache?: RequestCache
  isPublic?: boolean
}

export interface ApiError {
  status: number
  message: string
  isNotFound?: boolean
  isUnauthorized?: boolean
}

export type ApiResponse<T> = {
  data: T | null
  error: ApiError | null
}

class ApiClient {
  private baseUrl?: string

  constructor(baseUrl?: string) {
    this.baseUrl = baseUrl
  }

  async get<T = any>(
    path: string,
    token: string,
    options: FetchOptions & { customHeaders?: Record<string, string> } = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, token, { method: 'GET', ...options })
  }

  async post<T = any>(
    path: string,
    token: string,
    data: any,
    options: FetchOptions & { customHeaders?: Record<string, string> } = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, token, {
      method: 'POST',
      body: JSON.stringify(data),
      ...options
    })
  }

  async put<T = any>(
    path: string,
    token: string,
    data: any,
    options: FetchOptions & { customHeaders?: Record<string, string> } = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, token, {
      method: 'PUT',
      body: JSON.stringify(data),
      ...options
    })
  }

  async delete<T = any>(
    path: string,
    token: string,
    options: FetchOptions & { customHeaders?: Record<string, string> } = {}
  ): Promise<ApiResponse<T>> {
    return this.request<T>(path, token, { method: 'DELETE', ...options })
  }

  async request<T = any>(
    path: string,
    token: string,
    options: FetchOptions & { customHeaders?: Record<string, string> } = {}
  ): Promise<ApiResponse<T>> {
    try {
      const { cache, next, customHeaders, ...fetchOptions } = options

      const response = await fetch(`${this.baseUrl}${path}`, {
        ...fetchOptions,
        headers: {
          'Content-Type': 'application/json',
          ...customHeaders,
          ...fetchOptions.headers,
          ...(token && { Authorization: `Bearer ${token}` })
        },
        next,
        cache
      })

      if (!response.ok) {
        return {
          data: null,
          error: {
            status: response.status,
            message: response.statusText || `API Error: ${response.status}`,
            isNotFound: response.status === 404,
            isUnauthorized: response.status === 401
          }
        }
      }

      const data = await response.json()
      return {
        data,
        error: null
      }
    } catch (error) {
      console.error('Network error:', error)
      return {
        data: null,
        error: {
          status: 0,
          message: error instanceof Error ? error.message : 'Connection error',
          isNotFound: false,
          isUnauthorized: false
        }
      }
    }
  }
}

// Fallback to localhost:3001 if API_URL is not set (development)
const apiUrl = process.env.API_URL || 'http://localhost:3001'
console.log('ServerApi initialized with API_URL:', apiUrl)
export const serverApi = new ApiClient(apiUrl)
