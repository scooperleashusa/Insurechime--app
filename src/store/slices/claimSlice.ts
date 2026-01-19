import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { ClaimState, Claim } from '@types/claim.types'
import * as claimService from '@services/claimService'

const initialState: ClaimState = {
  claims: [],
  selectedClaim: null,
  isLoading: false,
  error: null,
}

export const fetchClaims = createAsyncThunk(
  'claims/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await claimService.getClaims()
    } catch (error: any) {
      return rejectWithValue(error.message)
    }
  }
)

export const submitClaim = createAsyncThunk(
  'claims/submit',
  async (claimData: Partial<Claim>, { rejectWithValue }) => {
    try {
      return await claimService.submitClaim(claimData)
    } catch (error: any) {
      return rejectWithValue(error.message)
    }
  }
)

const claimSlice = createSlice({
  name: 'claims',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    },
    setSelectedClaim: (state, action: PayloadAction<Claim | null>) => {
      state.selectedClaim = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchClaims.pending, state => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchClaims.fulfilled, (state, action) => {
        state.isLoading = false
        state.claims = action.payload
      })
      .addCase(fetchClaims.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(submitClaim.fulfilled, (state, action) => {
        state.claims.unshift(action.payload)
      })
  },
})

export const { clearError, setSelectedClaim } = claimSlice.actions
export default claimSlice.reducer
