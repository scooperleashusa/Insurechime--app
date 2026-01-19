import api from './api'
import { LoginCredentials, RegisterData, AuthResponse } from 'src/types/auth.types'
import { ApiResponse } from 'src/types/common.types'

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await api.post<any, ApiResponse<AuthResponse>>('/auth/login', credentials)
  return response.data
}

export const register = async (data: RegisterData): Promise<AuthResponse> => {
  const response = await api.post<any, ApiResponse<AuthResponse>>('/auth/register', data)
  return response.data
}

export const logout = async (): Promise<void> => {
  await api.post('/auth/logout')
  localStorage.removeItem('token')
}

export const refreshToken = async (): Promise<string> => {
  const response = await api.post<any, ApiResponse<{ token: string }>>('/auth/refresh')
  return response.data.token
}

export const forgotPassword = async (email: string): Promise<void> => {
  await api.post('/auth/forgot-password', { email })
}

export const resetPassword = async (token: string, password: string): Promise<void> => {
  await api.post('/auth/reset-password', { token, password })
}
