import api from './api'
import { UserProfile } from 'src/types/user.types'
import { ApiResponse } from 'src/types/common.types'

export const getProfile = async (): Promise<UserProfile> => {
  const response = await api.get<any, ApiResponse<UserProfile>>('/user/profile')
  return response.data
}

export const updateProfile = async (data: Partial<UserProfile>): Promise<UserProfile> => {
  const response = await api.put<any, ApiResponse<UserProfile>>('/user/profile', data)
  return response.data
}

export const updatePassword = async (currentPassword: string, newPassword: string): Promise<void> => {
  await api.put('/user/password', { currentPassword, newPassword })
}

export const uploadAvatar = async (file: File): Promise<string> => {
  const formData = new FormData()
  formData.append('avatar', file)
  const response = await api.post<any, ApiResponse<{ url: string }>>('/user/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
  return response.data.url
}

export const deleteAccount = async (): Promise<void> => {
  await api.delete('/user/account')
}
