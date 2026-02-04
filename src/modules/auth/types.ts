// Auth module types

import { User, AuthSession } from '@/types';

export interface AuthResult {
  user: User | null;
  session: AuthSession | null;
  error: Error | null;
}

export interface SignUpInput {
  email: string;
  password: string;
  nickname?: string;
}

export interface SignInInput {
  email: string;
  password: string;
}

export interface ResetPasswordInput {
  email: string;
}

export interface UpdatePasswordInput {
  password: string;
}
