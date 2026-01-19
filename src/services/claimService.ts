import api from './api'
import { Claim } from 'src/types/claim.types'
import { ApiResponse } from 'src/types/common.types'

export const getClaims = async (): Promise<Claim[]> => {
  const response = await api.get<any, ApiResponse<Claim[]>>('/claims')
  return response.data
}

export const getClaimById = async (id: string): Promise<Claim> => {
  const response = await api.get<any, ApiResponse<Claim>>(`/claims/${id}`)
  return response.data
}

export const submitClaim = async (claimData: Partial<Claim>): Promise<Claim> => {
  const response = await api.post<any, ApiResponse<Claim>>('/claims', claimData)
  return response.data
}

export const updateClaim = async (id: string, claimData: Partial<Claim>): Promise<Claim> => {
  const response = await api.put<any, ApiResponse<Claim>>(`/claims/${id}`, claimData)
  return response.data
}

export const uploadClaimDocument = async (claimId: string, file: File): Promise<void> => {
  const formData = new FormData()
  formData.append('file', file)
  await api.post(`/claims/${claimId}/documents`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  })
}
