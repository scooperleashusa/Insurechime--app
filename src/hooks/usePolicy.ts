import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@store/index'
import { fetchPolicies, fetchPolicyById, clearError, setSelectedPolicy } from '@store/slices/policySlice'
import { Policy } from 'src/types/policy.types'

export const usePolicy = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { policies, selectedPolicy, isLoading, error } = useSelector((state: RootState) => state.policies)

  const loadPolicies = async () => {
    return dispatch(fetchPolicies()).unwrap()
  }

  const loadPolicyById = async (id: string) => {
    return dispatch(fetchPolicyById(id)).unwrap()
  }

  const selectPolicy = (policy: Policy | null) => {
    dispatch(setSelectedPolicy(policy))
  }

  const handleClearError = () => {
    dispatch(clearError())
  }

  return {
    policies,
    selectedPolicy,
    isLoading,
    error,
    loadPolicies,
    loadPolicyById,
    selectPolicy,
    clearError: handleClearError,
  }
}
