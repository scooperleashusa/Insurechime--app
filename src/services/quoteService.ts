import api from './api'
import { Quote, QuoteRequest } from 'src/types/quote.types'
import { ApiResponse } from 'src/types/common.types'

export const getQuotes = async (): Promise<Quote[]> => {
  const response = await api.get<any, ApiResponse<Quote[]>>('/quotes')
  return response.data
}

export const getQuoteById = async (id: string): Promise<Quote> => {
  const response = await api.get<any, ApiResponse<Quote>>(`/quotes/${id}`)
  return response.data
}

export const requestQuote = async (quoteData: QuoteRequest): Promise<Quote> => {
  const response = await api.post<any, ApiResponse<Quote>>('/quotes', quoteData)
  return response.data
}

export const acceptQuote = async (id: string): Promise<Quote> => {
  const response = await api.post<any, ApiResponse<Quote>>(`/quotes/${id}/accept`)
  return response.data
}

export const declineQuote = async (id: string): Promise<void> => {
  await api.post(`/quotes/${id}/decline`)
}

export const compareQuotes = async (quoteIds: string[]): Promise<Quote[]> => {
  const response = await api.post<any, ApiResponse<Quote[]>>('/quotes/compare', { quoteIds })
  return response.data
}
