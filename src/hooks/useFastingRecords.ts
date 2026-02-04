// Fasting records hook

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { getFastingRecords, createFastingRecord, updateFastingRecord, supabase } from '@/services/supabase';
import { FastingRecord } from '@/types';

const FASTING_RECORDS_KEY = 'fasting-records';

export const useFastingRecords = (options?: { startDate?: string; endDate?: string; limit?: number }) => {
  const queryClient = useQueryClient();

  // Get current user
  const { data: user } = useQuery({
    queryKey: ['current-user'],
    queryFn: async () => {
      const { data } = await supabase.auth.getUser();
      return data.user;
    },
  });

  // Fetch records
  const recordsQuery = useQuery({
    queryKey: [FASTING_RECORDS_KEY, user?.id, options],
    queryFn: async () => {
      if (!user?.id) return [];
      const { data } = await getFastingRecords(user.id, options);
      return data || [];
    },
    enabled: !!user?.id,
  });

  // Create record mutation
  const createMutation = useMutation({
    mutationFn: async (record: Omit<FastingRecord, 'id' | 'createdAt' | 'updatedAt'>) => {
      const { data, error } = await createFastingRecord(record);
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FASTING_RECORDS_KEY] });
    },
  });

  // Update record mutation
  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<FastingRecord> }) => {
      const { data, error } = await updateFastingRecord(id, updates);
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [FASTING_RECORDS_KEY] });
    },
  });

  return {
    records: recordsQuery.data || [],
    isLoading: recordsQuery.isLoading,
    error: recordsQuery.error,
    createRecord: createMutation.mutate,
    updateRecord: updateMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
  };
};
