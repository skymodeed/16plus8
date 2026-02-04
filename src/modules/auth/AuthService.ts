// Auth service module

import {
  supabase,
  signUpWithEmail as supabaseSignUp,
  signInWithEmail as supabaseSignIn,
  signOut as supabaseSignOut,
  getCurrentUser,
  getSession,
  getUserProfile,
  updateUserProfile,
} from '@/services/supabase';
import { useAuthStore } from '@/stores';
import { User, AuthSession, UserProfile } from '@/types';
import { SignUpInput, SignInInput, AuthResult } from './types';

class AuthService {
  private store = useAuthStore;

  // Initialize auth state on app start
  async initialize(): Promise<boolean> {
    this.store.getState().setLoading(true);

    try {
      const { session, error } = await getSession();

      if (error || !session) {
        this.store.getState().setLoading(false);
        return false;
      }

      const { user } = await getCurrentUser();

      if (!user) {
        this.store.getState().setLoading(false);
        return false;
      }

      // Fetch user profile
      const profile = await getUserProfile(user.id);

      const userData: User = {
        id: user.id,
        email: user.email!,
        phone: user.phone || undefined,
        nickname: profile?.nickname,
        avatarUrl: profile?.avatarUrl,
        createdAt: user.created_at,
        updatedAt: user.updated_at || user.created_at,
      };

      const sessionData: AuthSession = {
        accessToken: session.access_token,
        refreshToken: session.refresh_token,
        expiresAt: session.expires_at || Date.now() / 1000 + 3600,
        user: userData,
      };

      this.store.getState().login(userData, sessionData);
      return true;
    } catch (error) {
      console.error('Auth initialization error:', error);
      return false;
    } finally {
      this.store.getState().setLoading(false);
    }
  }

  // Sign up with email
  async signUp(input: SignUpInput): Promise<AuthResult> {
    this.store.getState().setLoading(true);
    this.store.getState().clearError();

    try {
      const { data, error } = await supabaseSignUp(input.email, input.password);

      if (error) {
        this.store.getState().setError(error.message);
        return { user: null, session: null, error };
      }

      if (!data.user) {
        const err = new Error('User creation failed');
        this.store.getState().setError(err.message);
        return { user: null, session: null, error: err };
      }

      // Create user profile
      await updateUserProfile(data.user.id, {
        nickname: input.nickname,
      });

      const user: User = {
        id: data.user.id,
        email: data.user.email!,
        phone: data.user.phone || undefined,
        nickname: input.nickname,
        createdAt: data.user.created_at,
        updatedAt: data.user.updated_at || data.user.created_at,
      };

      const session: AuthSession | null = data.session
        ? {
            accessToken: data.session.access_token,
            refreshToken: data.session.refresh_token,
            expiresAt: data.session.expires_at || Date.now() / 1000 + 3600,
            user,
          }
        : null;

      if (session) {
        this.store.getState().login(user, session);
      }

      return { user, session, error: null };
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Unknown error');
      this.store.getState().setError(err.message);
      return { user: null, session: null, error: err };
    } finally {
      this.store.getState().setLoading(false);
    }
  }

  // Sign in with email
  async signIn(input: SignInInput): Promise<AuthResult> {
    this.store.getState().setLoading(true);
    this.store.getState().clearError();

    try {
      const { data, error } = await supabaseSignIn(input.email, input.password);

      if (error) {
        this.store.getState().setError(error.message);
        return { user: null, session: null, error };
      }

      if (!data.user || !data.session) {
        const err = new Error('Authentication failed');
        this.store.getState().setError(err.message);
        return { user: null, session: null, error: err };
      }

      // Fetch user profile
      const profile = await getUserProfile(data.user.id);

      const user: User = {
        id: data.user.id,
        email: data.user.email!,
        phone: data.user.phone || undefined,
        nickname: profile?.nickname,
        avatarUrl: profile?.avatarUrl,
        createdAt: data.user.created_at,
        updatedAt: data.user.updated_at || data.user.created_at,
      };

      const session: AuthSession = {
        accessToken: data.session.access_token,
        refreshToken: data.session.refresh_token,
        expiresAt: data.session.expires_at || Date.now() / 1000 + 3600,
        user,
      };

      this.store.getState().login(user, session);
      return { user, session, error: null };
    } catch (error) {
      const err = error instanceof Error ? error : new Error('Unknown error');
      this.store.getState().setError(err.message);
      return { user: null, session: null, error: err };
    } finally {
      this.store.getState().setLoading(false);
    }
  }

  // Sign out
  async signOut(): Promise<void> {
    this.store.getState().setLoading(true);

    try {
      await supabaseSignOut();
      this.store.getState().logout();
    } catch (error) {
      console.error('Sign out error:', error);
    } finally {
      this.store.getState().setLoading(false);
    }
  }

  // Update user profile
  async updateProfile(updates: Partial<UserProfile>): Promise<void> {
    const user = this.store.getState().user;
    if (!user) return;

    try {
      const { data, error } = await updateUserProfile(user.id, updates);

      if (error) {
        console.error('Update profile error:', error);
        return;
      }

      if (data) {
        this.store.getState().updateUser({
          nickname: data.nickname,
          avatarUrl: data.avatarUrl,
        });
      }
    } catch (error) {
      console.error('Update profile error:', error);
    }
  }

  // Listen to auth state changes
  onAuthStateChange(callback: (event: string, session: any) => void) {
    return supabase.auth.onAuthStateChange(callback);
  }
}

export const authService = new AuthService();
