import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@store/index'
import { fetchQuotes, requestQuote, clearError, setSelectedQuote } from '@store/slices/quoteSlice'
import { Quote, QuoteRequest } from 'src/types/quote.types'

export const useQuote = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { quotes, selectedQuote, isLoading, error } = useSelector((state: RootState) => state.quotes)

  const loadQuotes = async () => {
    return dispatch(fetchQuotes()).unwrap()
  }

  const createQuote = async (quoteData: QuoteRequest) => {
    return dispatch(requestQuote(quoteData)).unwrap()
  }

  const selectQuote = (quote: Quote | null) => {
    dispatch(setSelectedQuote(quote))
  }

  const handleClearError = () => {
    dispatch(clearError())
  }

  return {
    quotes,
    selectedQuote,
    isLoading,
    error,
    loadQuotes,
    createQuote,
    selectQuote,
    clearError: handleClearError,
  }
}
