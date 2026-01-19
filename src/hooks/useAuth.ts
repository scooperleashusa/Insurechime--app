import { useSelector, useDispatch } from 'react-redux'
import { RootState, AppDispatch } from '@store/index'
import { login, register, logout, clearError } from '@store/slices/authSlice'
import { LoginCredentials, RegisterData } from 'src/types/auth.types'

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>()
  const { user, isAuthenticated, isLoading, error } = useSelector((state: RootState) => state.auth)

  const handleLogin = async (credentials: LoginCredentials) => {
    return dispatch(login(credentials)).unwrap()
  }

  const handleRegister = async (data: RegisterData) => {
    return dispatch(register(data)).unwrap()
  }

  const handleLogout = async () => {
    return dispatch(logout()).unwrap()
  }

  const handleClearError = () => {
    dispatch(clearError())
  }

  return {
    user,
    isAuthenticated,
    isLoading,
    error,
    login: handleLogin,
    register: handleRegister,
    logout: handleLogout,
    clearError: handleClearError,
  }
}
