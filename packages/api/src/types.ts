/**
 * API type definitions
 */

export interface ApiResponse<T> {
  success: boolean
  data?: T
  error?: {
    message: string
    code: string
  }
}

export interface ApiConfig {
  baseURL: string
  timeout?: number
  headers?: Record<string, string>
}
