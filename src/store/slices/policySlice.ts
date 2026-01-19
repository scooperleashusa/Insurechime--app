import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import { PolicyState, Policy } from '@types/policy.types'
import * as policyService from '@services/policyService'

const initialState: PolicyState = {
  policies: [],
  selectedPolicy: null,
  isLoading: false,
  error: null,
}

export const fetchPolicies = createAsyncThunk(
  'policies/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await policyService.getPolicies()
    } catch (error: any) {
      return rejectWithValue(error.message)
    }
  }
)

export const fetchPolicyById = createAsyncThunk(
  'policies/fetchById',
  async (id: string, { rejectWithValue }) => {
    try {
      return await policyService.getPolicyById(id)
    } catch (error: any) {
      return rejectWithValue(error.message)
    }
  }
)

const policySlice = createSlice({
  name: 'policies',
  initialState,
  reducers: {
    clearError: state => {
      state.error = null
    },
    setSelectedPolicy: (state, action: PayloadAction<Policy | null>) => {
      state.selectedPolicy = action.payload
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchPolicies.pending, state => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchPolicies.fulfilled, (state, action) => {
        state.isLoading = false
        state.policies = action.payload
      })
      .addCase(fetchPolicies.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload as string
      })
      .addCase(fetchPolicyById.fulfilled, (state, action) => {
        state.selectedPolicy = action.payload
      })
  },
})

export const { clearError, setSelectedPolicy } = policySlice.actions
export default policySlice.reducer
