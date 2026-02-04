// Supabase client configuration

import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@/config/supabase.config';
import { User, FastingRecord, CheckInRecord, UserProfile } from '@/types';

// Create Supabase client
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
  auth: {
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});

// Database types
export type Database = {
  public: {
    Tables: {
      users: {
        Row: User;
        Insert: Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<User>;
      };
      fasting_records: {
        Row: FastingRecord;
        Insert: Omit<FastingRecord, 'id' | 'createdAt' | 'updatedAt'>;
        Update: Partial<FastingRecord>;
      };
      check_in_records: {
        Row: CheckInRecord;
        Insert: Omit<CheckInRecord, 'id' | 'createdAt'>;
        Update: Partial<CheckInRecord>;
      };
    };
  };
};

// Auth helpers
export const signUpWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
  });
  return { data, error };
};

export const signInWithEmail = async (email: string, password: string) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  return { data, error };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data: { user }, error } = await supabase.auth.getUser();
  return { user, error };
};

export const getSession = async () => {
  const { data: { session }, error } = await supabase.auth.getSession();
  return { session, error };
};

// User profile helpers
export const getUserProfile = async (userId: string): Promise<UserProfile | null> => {
  const { data, error } = await supabase
    .from('users')
    .select('*')
    .eq('id', userId)
    .single();

  if (error) {
    console.error('Error fetching user profile:', error);
    return null;
  }

  return data as UserProfile;
};

export const updateUserProfile = async (userId: string, updates: Partial<UserProfile>) => {
  const { data, error } = await supabase
    .from('users')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', userId)
    .select()
    .single();

  return { data: data as UserProfile | null, error };
};

// Fasting record helpers
export const createFastingRecord = async (record: Omit<FastingRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
  const { data, error } = await supabase
    .from('fasting_records')
    .insert([record])
    .select()
    .single();

  return { data: data as FastingRecord | null, error };
};

export const updateFastingRecord = async (recordId: string, updates: Partial<FastingRecord>) => {
  const { data, error } = await supabase
    .from('fasting_records')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', recordId)
    .select()
    .single();

  return { data: data as FastingRecord | null, error };
};

export const getFastingRecords = async (userId: string, options?: { startDate?: string; endDate?: string; limit?: number }) => {
  let query = supabase
    .from('fasting_records')
    .select('*')
    .eq('user_id', userId)
    .order('start_time', { ascending: false });

  if (options?.startDate) {
    query = query.gte('start_time', options.startDate);
  }

  if (options?.endDate) {
    query = query.lte('start_time', options.endDate);
  }

  if (options?.limit) {
    query = query.limit(options.limit);
  }

  const { data, error } = await query;
  return { data: data as FastingRecord[] | null, error };
};

export const getCurrentFastingRecord = async (userId: string) => {
  const { data, error } = await supabase
    .from('fasting_records')
    .select('*')
    .eq('user_id', userId)
    .eq('status', 'ongoing')
    .order('start_time', { ascending: false })
    .limit(1)
    .single();

  return { data: data as FastingRecord | null, error };
};

// Check-in record helpers
export const createCheckInRecord = async (userId: string, date: string) => {
  const { data, error } = await supabase
    .from('check_in_records')
    .insert([{ user_id: userId, check_in_date: date }])
    .select()
    .single();

  return { data: data as CheckInRecord | null, error };
};

export const getCheckInRecords = async (userId: string, startDate: string, endDate: string) => {
  const { data, error } = await supabase
    .from('check_in_records')
    .select('*')
    .eq('user_id', userId)
    .gte('check_in_date', startDate)
    .lte('check_in_date', endDate)
    .order('check_in_date', { ascending: false });

  return { data: data as CheckInRecord[] | null, error };
};

// Real-time subscriptions
export const subscribeToFastingRecords = (userId: string, callback: (payload: any) => void) => {
  return supabase
    .channel('fasting_records')
    .on(
      'postgres_changes',
      {
        event: '*',
        schema: 'public',
        table: 'fasting_records',
        filter: `user_id=eq.${userId}`,
      },
      callback
    )
    .subscribe();
};

export const subscribeToUserProfile = (userId: string, callback: (payload: any) => void) => {
  return supabase
    .channel('users')
    .on(
      'postgres_changes',
      {
        event: 'UPDATE',
        schema: 'public',
        table: 'users',
        filter: `id=eq.${userId}`,
      },
      callback
    )
    .subscribe();
};
