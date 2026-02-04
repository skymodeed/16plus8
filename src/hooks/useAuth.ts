// Auth hook

import { useEffect, useCallback } from 'react';
import { authService, useAuthStore } from '@/modules/auth';
import { SignUpInput, SignInInput } from '@/modules/auth/types';

export const useAuth = () => {
  const store = useAuthStore();

  // Initialize auth on mount
  useEffect(() => {
    authService.initialize();
  }, []);

  // Sign up
  const signUp = useCallback(async (input: SignUpInput) => {
    return await authService.signUp(input);
  }, []);

  // Sign in
  const signIn = useCallback(async (input: SignInInput) => {
    return await authService.signIn(input);
  }, []);

  // Sign out
  const signOut = useCallback(async () => {
    await authService.signOut();
  }, []);

  // Update profile
  const updateProfile = useCallback(async (updates: Parameters<typeof authService.updateProfile>[0]) => {
    await authService.updateProfile(updates);
  }, []);

  return {
    user: store.user,
    isAuthenticated: store.isAuthenticated,
    isLoading: store.isLoading,
    error: store.error,
    signUp,
    signIn,
    signOut,
    updateProfile,
    clearError: store.clearError,
  };
};
