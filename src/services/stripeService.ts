import api from './api'
import { Payment, PaymentMethodInfo, StripePaymentIntent, CreatePaymentParams, ConfirmPaymentParams } from '@types/payment.types'
import { ApiResponse } from '@types/common.types'
import { stripeEndpoints } from '@config/stripe.config'

/**
 * Stripe Payment Service
 * Handles all Stripe-related payment operations
 */

// Payment Intent Operations
export const createPaymentIntent = async (params: CreatePaymentParams): Promise<StripePaymentIntent> => {
  const response = await api.post<any, ApiResponse<StripePaymentIntent>>(
    stripeEndpoints.createPaymentIntent,
    params
  )
  return response.data
}

export const confirmPaymentIntent = async (params: ConfirmPaymentParams): Promise<{ success: boolean; payment: Payment }> => {
  const response = await api.post<any, ApiResponse<{ success: boolean; payment: Payment }>>(
    stripeEndpoints.confirmPayment,
    params
  )
  return response.data
}

export const retrievePaymentIntent = async (paymentIntentId: string): Promise<StripePaymentIntent> => {
  const response = await api.get<any, ApiResponse<StripePaymentIntent>>(
    `${stripeEndpoints.createPaymentIntent}/${paymentIntentId}`
  )
  return response.data
}

// Payment Methods
export const listPaymentMethods = async (): Promise<PaymentMethodInfo[]> => {
  const response = await api.get<any, ApiResponse<PaymentMethodInfo[]>>(
    stripeEndpoints.listPaymentMethods
  )
  return response.data
}

export const attachPaymentMethod = async (paymentMethodId: string): Promise<PaymentMethodInfo> => {
  const response = await api.post<any, ApiResponse<PaymentMethodInfo>>(
    stripeEndpoints.attachPaymentMethod,
    { paymentMethodId }
  )
  return response.data
}

export const detachPaymentMethod = async (paymentMethodId: string): Promise<void> => {
  await api.post(stripeEndpoints.detachPaymentMethod, { paymentMethodId })
}

export const setDefaultPaymentMethod = async (paymentMethodId: string): Promise<void> => {
  await api.post(stripeEndpoints.setDefaultPaymentMethod, { paymentMethodId })
}

// Payment History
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

// Legacy Payment Methods (backward compatibility)
export const getPaymentMethods = async (): Promise<PaymentMethodInfo[]> => {
  return listPaymentMethods()
}

export const addPaymentMethod = async (methodData: Partial<PaymentMethodInfo>): Promise<PaymentMethodInfo> => {
  const response = await api.post<any, ApiResponse<PaymentMethodInfo>>('/payment-methods', methodData)
  return response.data
}

export const deletePaymentMethod = async (id: string): Promise<void> => {
  await api.delete(`/payment-methods/${id}`)
}

export const setDefaultMethod = async (id: string): Promise<void> => {
  await api.put(`/payment-methods/${id}/default`)
}
