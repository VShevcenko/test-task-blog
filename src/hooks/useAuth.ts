import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { RootState, AppDispatch } from '@/store';
import { 
  loginUser, 
  registerUser, 
  logoutUser, 
  checkAuthState,
  clearError 
} from '@/store/slices/authSlice';
import { LoginCredentials, RegisterCredentials } from '@/types';

export const useAuth = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { user, loading, error } = useSelector((state: RootState) => state.auth);

  const login = useCallback(async (credentials: LoginCredentials) => {
    return await dispatch(loginUser(credentials));
  }, [dispatch]);

  const register = useCallback(async (credentials: RegisterCredentials) => {
    return await dispatch(registerUser(credentials));
  }, [dispatch]);

  const logout = useCallback(async () => {
    return await dispatch(logoutUser());
  }, [dispatch]);

  const checkAuth = useCallback(async () => {
    return await dispatch(checkAuthState());
  }, [dispatch]);

  const clearAuthError = useCallback(() => {
    dispatch(clearError());
  }, [dispatch]);

  return {
    user,
    loading,
    error,
    login,
    register,
    logout,
    checkAuth,
    clearAuthError,
    isAuthenticated: !!user,
  };
};
