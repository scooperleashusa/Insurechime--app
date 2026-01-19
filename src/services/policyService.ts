import api from './api'
import { Policy } from 'src/types/policy.types'
import { ApiResponse, PaginatedResponse } from 'src/types/common.types'

export const getPolicies = async (): Promise<Policy[]> => {
  const response = await api.get<any, ApiResponse<Policy[]>>('/policies')
  return response.data
}

export const getPolicyById = async (id: string): Promise<Policy> => {
  const response = await api.get<any, ApiResponse<Policy>>(`/policies/${id}`)
  return response.data
}

export const createPolicy = async (policyData: Partial<Policy>): Promise<Policy> => {
  const response = await api.post<any, ApiResponse<Policy>>('/policies', policyData)
  return response.data
}

export const updatePolicy = async (id: string, policyData: Partial<Policy>): Promise<Policy> => {
  const response = await api.put<any, ApiResponse<Policy>>(`/policies/${id}`, policyData)
  return response.data
}

export const cancelPolicy = async (id: string): Promise<void> => {
  await api.delete(`/policies/${id}`)
}

export const downloadPolicyDocument = async (policyId: string, documentId: string): Promise<Blob> => {
  const response = await api.get(`/policies/${policyId}/documents/${documentId}`, {
    responseType: 'blob',
  })
  return response as unknown as Blob
}
