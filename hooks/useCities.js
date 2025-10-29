// ✅ API call to list cities with optional filters
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/api/axiosInstance";

const fetchCities = async ({
  page = 1,
  pageSize = 20,
  search = "",
  orderBy = "name",
  orderDir = "asc",
  includeCounts = false,
} = {}) => {
  console.log('📡 Fetching cities with params:', { page, pageSize, search, orderBy, orderDir, includeCounts });
  const { data } = await axiosInstance.get("/cities", {
    params: { page, pageSize, search, orderBy, orderDir, includeCounts },
  });
  console.log('✅ Cities fetched:', data);
  return data;
};

// ✅ React Query hook
export const useCities = (filters = {}, options = {}) => {
  return useQuery({
    queryKey: ["cities", filters],
    queryFn: () => fetchCities(filters),
    ...options,
  });
};

// ✅ API function to create a city
const createCity = async (cityData) => {
  const { data } = await axiosInstance.post("/cities", cityData);
  return data;
};

// ✅ React Query hook for create
export const useCreateCity = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createCity,
    onSuccess: () => {
      // Invalidate and refetch cities after successful creation
      queryClient.invalidateQueries({ queryKey: ["cities"] });
    },
  });
};

// ✅ API function to update a city
const updateCity = async ({ id, cityData }) => {
  const { data } = await axiosInstance.patch(`/cities/${id}`, cityData);
  return data;
};

// ✅ React Query hook for update
export const useUpdateCity = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateCity,
    onSuccess: () => {
      // Invalidate and refetch cities after successful update
      queryClient.invalidateQueries({ queryKey: ["cities"] });
    },
  });
};

// ✅ API function to delete a city
const deleteCity = async (id) => {
  const { data } = await axiosInstance.delete(`/cities/${id}`);
  return data;
};

// ✅ React Query hook for delete
export const useDeleteCity = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteCity,
    onSuccess: () => {
      // Invalidate and refetch cities after successful deletion
      queryClient.invalidateQueries({ queryKey: ["cities"] });
    },
  });
};