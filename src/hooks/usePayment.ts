import { useState, useCallback } from 'react'
import * as paymentService from '@services/paymentService'
import { Payment, PaymentMethodInfo } from 'src/types/payment.types'

export const usePayment = () => {
  const [payments, setPayments] = useState<Payment[]>([])
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethodInfo[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const loadPayments = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await paymentService.getPayments()
      setPayments(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const loadPaymentMethods = useCallback(async () => {
    setIsLoading(true)
    setError(null)
    try {
      const data = await paymentService.getPaymentMethods()
      setPaymentMethods(data)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const addPaymentMethod = useCallback(async (methodData: Partial<PaymentMethodInfo>) => {
    setIsLoading(true)
    setError(null)
    try {
      const newMethod = await paymentService.addPaymentMethod(methodData)
      setPaymentMethods(prev => [...prev, newMethod])
      return newMethod
    } catch (err: any) {
      setError(err.message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    payments,
    paymentMethods,
    isLoading,
    error,
    loadPayments,
    loadPaymentMethods,
    addPaymentMethod,
  }
}
