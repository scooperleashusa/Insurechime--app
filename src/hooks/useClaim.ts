import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@store/index'
import { fetchClaims, submitClaim, clearError, setSelectedClaim } from '@store/slices/claimSlice'
import { Claim } from 'src/types/claim.types'

export const useClaim = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { claims, selectedClaim, isLoading, error } = useSelector((state: RootState) => state.claims)

  const loadClaims = async () => {
    return dispatch(fetchClaims()).unwrap()
  }

  const createClaim = async (claimData: Partial<Claim>) => {
    return dispatch(submitClaim(claimData)).unwrap()
  }

  const selectClaim = (claim: Claim | null) => {
    dispatch(setSelectedClaim(claim))
  }

  const handleClearError = () => {
    dispatch(clearError())
  }

  return {
    claims,
    selectedClaim,
    isLoading,
    error,
    loadClaims,
    createClaim,
    selectClaim,
    clearError: handleClearError,
  }
}
