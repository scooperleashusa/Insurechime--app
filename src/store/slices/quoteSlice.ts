import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { QuoteState, Quote, QuoteRequest } from '@types/quote.types'
import * as quoteService from '@services/quoteService'

const initialState: QuoteState = {
  quotes: [],
  selectedQuote: null,
  isLoading: false,
  error: null,
}

export const fetchQuotes = createAsyncThunk(
  'quotes/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await quoteService.getQuotes()
    } catch (error: any) {
      return rejectWithValue(error.message)
    }
  }
)

export const requestQuote = createAsyncThunk(
  'quotes/request',
  async (quoteData: QuoteRequest, { rejectWithValue }) => {
    try {
      return await quoteService.requestQuote(quoteData)
    } catch (error: any) {
      return rejectWithValue(error.message)
    }
  }
)

const quoteSlice = createSlice({
  name: 'quotes',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    },
    setSelectedQuote: (state, action: PayloadAction<Quote | null>) => {
      state.selectedQuote = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchQuotes.pending, state => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchQuotes.fulfilled, (state, action) => {
        state.isLoading = false
        state.quotes = action.payload
      })
      .addCase(fetchQuotes.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(requestQuote.fulfilled, (state, action) => {
        state.quotes.unshift(action.payload)
      })
  },
})

export const { clearError, setSelectedQuote } = quoteSlice.actions
export default quoteSlice.reducer
