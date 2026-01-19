import { useCallback, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { CreatePaymentParams, Payment, PaymentMethodInfo } from '@types/payment.types'
import * as stripeService from '@services/stripeService'
import { RootState } from '@store/index'

export const useStripePayments = () => {
  const dispatch = useDispatch()
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const createPayment = useCallback(
    async (params: CreatePaymentParams) => {
      try {
        setIsLoading(true)
        setError(null)
        const paymentIntent = await stripeService.createPaymentIntent(params)
        return paymentIntent
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to create payment'
        setError(message)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const confirmPayment = useCallback(
    async (paymentIntentId: string, paymentMethodId?: string) => {
      try {
        setIsLoading(true)
        setError(null)
        const result = await stripeService.confirmPaymentIntent({
          paymentIntentId,
          paymentMethodId,
        })
        return result
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to confirm payment'
        setError(message)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const listPaymentMethods = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const methods = await stripeService.listPaymentMethods()
      return methods
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load payment methods'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  const attachPaymentMethod = useCallback(
    async (paymentMethodId: string) => {
      try {
        setIsLoading(true)
        setError(null)
        const method = await stripeService.attachPaymentMethod(paymentMethodId)
        return method
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to attach payment method'
        setError(message)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const detachPaymentMethod = useCallback(
    async (paymentMethodId: string) => {
      try {
        setIsLoading(true)
        setError(null)
        await stripeService.detachPaymentMethod(paymentMethodId)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to detach payment method'
        setError(message)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const setDefault = useCallback(
    async (paymentMethodId: string) => {
      try {
        setIsLoading(true)
        setError(null)
        await stripeService.setDefaultPaymentMethod(paymentMethodId)
      } catch (err) {
        const message = err instanceof Error ? err.message : 'Failed to set default payment method'
        setError(message)
        throw err
      } finally {
        setIsLoading(false)
      }
    },
    []
  )

  const getPayments = useCallback(async () => {
    try {
      setIsLoading(true)
      setError(null)
      const payments = await stripeService.getPayments()
      return payments
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to load payments'
      setError(message)
      throw err
    } finally {
      setIsLoading(false)
    }
  }, [])

  return {
    isLoading,
    error,
    createPayment,
    confirmPayment,
    listPaymentMethods,
    attachPaymentMethod,
    detachPaymentMethod,
    setDefault,
    getPayments,
  }
}

export default useStripePayments
