import { ApiError } from 'src/types/common.types'

export const handleApiError = (error: any): string => {
  if (error.message) {
    return error.message
  }
  
  if (error.response?.data?.message) {
    return error.response.data.message
  }
  
  if (error.response?.status) {
    const statusMessages: Record<number, string> = {
      400: 'Bad request. Please check your input.',
      401: 'Authentication required. Please log in.',
      403: 'Access denied. You do not have permission.',
      404: 'Resource not found.',
      500: 'Server error. Please try again later.',
      503: 'Service unavailable. Please try again later.',
    }
    return statusMessages[error.response.status] || 'An error occurred.'
  }
  
  return 'An unexpected error occurred. Please try again.'
}

export const logError = (error: any, context?: string): void => {
  console.error(`[Error${context ? ` - ${context}` : ''}]:`, error)
  
  // In production, send to error tracking service
  if (import.meta.env.PROD) {
    // Example: Sentry.captureException(error)
  }
}

export const isNetworkError = (error: any): boolean => {
  return !error.response && error.message === 'Network Error'
}

export const isTimeoutError = (error: any): boolean => {
  return error.code === 'ECONNABORTED'
}

export const createErrorMessage = (field: string, type: string): string => {
  const messages: Record<string, Record<string, string>> = {
    required: {
      default: 'This field is required',
      email: 'Email is required',
      password: 'Password is required',
    },
    invalid: {
      default: 'This field is invalid',
      email: 'Please enter a valid email address',
      phone: 'Please enter a valid phone number',
      date: 'Please enter a valid date',
    },
  }
  
  return messages[type]?.[field] || messages[type]?.default || 'Invalid input'
}
