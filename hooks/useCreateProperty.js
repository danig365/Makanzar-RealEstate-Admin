// src/hooks/useCreateProperty.js
import { useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/api/axiosInstance";

// API function
const createProperty = async (propertyData) => {
  const { data } = await axiosInstance.post("/properties", propertyData);
  return data;
};

// React Query hook
export const useCreateProperty = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProperty,
    onSuccess: () => {
      // invalidate and refetch all "properties" queries
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
};

export function useHardDeleteProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id) => {
      const { data } = await axiosInstance.delete(`/properties/${id}/hard`);
      return data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
    },
  });
}
