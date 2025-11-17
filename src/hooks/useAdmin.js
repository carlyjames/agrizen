import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api from '@/lib/axios';

export const useAdmin = () => {
  const queryClient = useQueryClient();

  // Fetch crops
  const { data: loans, isLoading: loansLoading } = useQuery({
    queryKey: ['loans'],
    queryFn: async () => {
      const { data } = await api.get('/loan');
      return data;
    },
  });

  // Fetch loans metrics
  const { data: generalLoans, isLoading: generalLoansLoading } = useQuery({
    queryKey: ['generalLoans'],
    queryFn: async () => {
      const { data } = await api.get('/loan/metrics');
      return data;
    },
  });

  // Fetch loans metrics
  const { data: farmers, isLoading: farmersLoading } = useQuery({
    queryKey: ['farmers'],
    queryFn: async () => {
      const { data } = await api.get('/profile/farmers');
      return data;
    },
  });

  // Add crop
  const addCropMutation = useMutation({
    mutationFn: async (cropData) => {
      const { data } = await api.post('/farmer/crops', cropData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
    },
  });

  // Update crop
  const updateCropMutation = useMutation({
    mutationFn: async ({ id, ...cropData }) => {
      const { data } = await api.put(`/farmer/crops/${id}`, cropData);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
    },
  });

  // Delete crop
  const deleteCropMutation = useMutation({
    mutationFn: async (id) => {
      await api.delete(`/farmer/crops/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['crops'] });
    },
  });

  return {
    loans,
    loansLoading,
    // totalLoans,
    generalLoans,
    generalLoansLoading,
    // totalLoansLoading,
    farmers,
    farmersLoading,
    addCrop: addCropMutation.mutate,
    updateCrop: updateCropMutation.mutate,
    deleteCrop: deleteCropMutation.mutate,
  };
};