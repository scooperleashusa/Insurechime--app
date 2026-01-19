import api from './api'
import { Payment, PaymentMethodInfo } from 'src/types/payment.types'
import { ApiResponse } from 'src/types/common.types'

export const getPayments = async (): Promise<Payment[]> => {
  const response = await api.get<any, ApiResponse<Payment[]>>('/payments')
  return response.data
}

export const getPaymentById = async (id: string): Promise<Payment> => {
  const response = await api.get<any, ApiResponse<Payment>>(`/payments/${id}`)
  return response.data
}

export const createPayment = async (paymentData: Partial<Payment>): Promise<Payment> => {
  const response = await api.post<any, ApiResponse<Payment>>('/payments', paymentData)
  return response.data
}

export const getPaymentMethods = async (): Promise<PaymentMethodInfo[]> => {
  const response = await api.get<any, ApiResponse<PaymentMethodInfo[]>>('/payment-methods')
  return response.data
}

export const addPaymentMethod = async (methodData: Partial<PaymentMethodInfo>): Promise<PaymentMethodInfo> => {
  const response = await api.post<any, ApiResponse<PaymentMethodInfo>>('/payment-methods', methodData)
  return response.data
}

export const deletePaymentMethod = async (id: string): Promise<void> => {
  await api.delete(`/payment-methods/${id}`)
}

export const setDefaultPaymentMethod = async (id: string): Promise<void> => {
  await api.put(`/payment-methods/${id}/default`)
}
