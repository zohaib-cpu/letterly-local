import { AxiosError } from 'axios'

export const catchAxiosError = (error: unknown): string => {
  if (error instanceof AxiosError) {
    if (error.response?.data) {
      // Prefer user-friendly message field over error field
      const data = error.response.data
      if (typeof data === 'object' && data !== null) {
        return (data as any).message || (data as any).error || error.message
      }
      // If data is a string, try to parse it as JSON (in case backend returns JSON string)
      if (typeof data === 'string') {
        try {
          const parsed = JSON.parse(data)
          if (parsed && typeof parsed === 'object') {
            return parsed.message || parsed.error || data
          }
        } catch {
          // Not JSON, use the string as-is
        }
      }
      return String(data)
    } else {
      return error.message
    }
  }

  // Handle regular Error objects that might contain JSON strings
  if (error instanceof Error) {
    const errorMessage = error.message

    // Try to extract message from JSON string if present
    // Pattern: "Request failed with status 400: {"message":"..."}"
    const jsonMatch = errorMessage.match(/\{"message"\s*:\s*"([^"]+)"[^}]*\}/)
    if (jsonMatch && jsonMatch[1]) {
      return jsonMatch[1]
    }

    // Try to parse if the entire message is JSON
    try {
      const parsed = JSON.parse(errorMessage)
      if (parsed && typeof parsed === 'object' && parsed.message) {
        return parsed.message
      }
    } catch {
      // Not JSON, continue with original message
    }

    // If message contains "Request failed with status" and JSON, try to extract
    if (errorMessage.includes('Request failed with status') && errorMessage.includes('{')) {
      const jsonStart = errorMessage.indexOf('{')
      const jsonEnd = errorMessage.lastIndexOf('}') + 1
      if (jsonStart >= 0 && jsonEnd > jsonStart) {
        try {
          const jsonStr = errorMessage.substring(jsonStart, jsonEnd)
          const parsed = JSON.parse(jsonStr)
          if (parsed && typeof parsed === 'object' && parsed.message) {
            return parsed.message
          }
        } catch {
          // JSON parsing failed, use original message
        }
      }
    }

    return errorMessage
  }

  return 'Cannot connect to api, please try later'
}

/**
 * Enhanced error handler that provides admin-specific details
 */
export const catchAxiosErrorWithDetails = (
  error: unknown,
  isAdmin: boolean = false
): {
  message: string
  details?: string
  statusCode?: number
  requestId?: string
} => {
  if (error instanceof AxiosError) {
    // Prefer user-friendly message field over error field
    const data = error.response?.data
    const baseMessage =
      (typeof data === 'object' && data !== null && (data as any).message) ||
      (typeof data === 'object' && data !== null && (data as any).error) ||
      error.message ||
      'API request failed'

    const result: {
      message: string
      details?: string
      statusCode?: number
      requestId?: string
    } = {
      message: baseMessage,
      statusCode: error.response?.status,
      requestId: error.response?.headers?.['x-request-id']
    }

    // Add detailed information for admins
    if (isAdmin || process.env.NODE_ENV === 'development') {
      const details = []

      if (error.config?.url) {
        details.push(`URL: ${error.config.method?.toUpperCase()} ${error.config.url}`)
      }

      if (error.response?.status) {
        details.push(`Status: ${error.response.status} ${error.response.statusText}`)
      }

      if (error.response?.data && typeof error.response.data === 'object') {
        details.push(`Response: ${JSON.stringify(error.response.data, null, 2)}`)
      }

      if (error.code) {
        details.push(`Code: ${error.code}`)
      }

      if (details.length > 0) {
        result.details = details.join('\n')
      }
    }

    return result
  }

  return {
    message: 'Cannot connect to api, please try later',
    details: isAdmin ? `Error type: ${typeof error}, Value: ${String(error)}` : undefined
  }
}
