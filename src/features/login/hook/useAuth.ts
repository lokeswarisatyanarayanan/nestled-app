import { useAppStore } from '@src/state';

export const useAuth = () => {
  const email = useAppStore(state => state.auth.email);
  const password = useAppStore(state => state.auth.password);
  const confirmPassword = useAppStore(state => state.auth.confirmPassword);
  const user = useAppStore(state => state.auth.user);
  const isLoading = useAppStore(state => state.auth.isLoading);
  const error = useAppStore(state => state.auth.error);

  const setEmail = useAppStore(state => state.auth.setEmail);
  const setPassword = useAppStore(state => state.auth.setPassword);
  const setConfirmPassword = useAppStore(state => state.auth.setConfirmPassword);
  const clearAuthState = useAppStore(state => state.auth.clearAuthState);
  const login = useAppStore(state => state.auth.login);
  const signup = useAppStore(state => state.auth.signup);
  const logout = useAppStore(state => state.auth.logout);

  const isValidEmail = email.includes('@') && email.includes('.');
  const isLoginFormValid = isValidEmail && password.length >= 6;
  const isSignupFormValid =
    isLoginFormValid && confirmPassword === password && confirmPassword.length >= 6;

  return {
    email,
    password,
    confirmPassword,
    user,
    isLoading,
    error,
    isValidEmail,
    isLoginFormValid,
    isSignupFormValid,
    setEmail,
    setPassword,
    setConfirmPassword,
    clearAuthState,
    login,
    signup,
    logout,
  };
};
