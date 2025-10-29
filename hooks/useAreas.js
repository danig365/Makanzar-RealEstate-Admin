// ✅ API call to list areas with optional filters
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axiosInstance from "@/api/axiosInstance";

const fetchAreas = async ({
  cityId,
  q = "",
  page = 1,
  pageSize = 20,
  orderBy = "name",
  orderDir = "asc",
} = {}) => {
  const { data } = await axiosInstance.get("/areas", {
    params: {
      cityId,
      q,
      page,
      pageSize,
      orderBy,
      orderDir,
    },
  });

  return data;
};

// ✅ React Query hook
export const useAreas = (filters = {}, options = {}) => {
  return useQuery({
    queryKey: ["areas", filters],
    queryFn: () => fetchAreas(filters),
    ...options,
  });
};

// ✅ API function to create an area
const createArea = async ({ name, cityId, slug }) => {
  const { data } = await axiosInstance.post("/areas", {
    name,
    cityId,
    slug,
  });

  return data;
};

// ✅ React Query mutation hook for create
export const useCreateArea = (options = {}) => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: createArea,
    onSuccess: () => {
      // Invalidate and refetch areas after successful creation
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
    ...options,
  });
};

// ✅ API function to update an area
const updateArea = async ({ id, areaData }) => {
  const { data } = await axiosInstance.patch(`/areas/${id}`, areaData);
  return data;
};

// ✅ React Query hook for update
export const useUpdateArea = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: updateArea,
    onSuccess: () => {
      // Invalidate and refetch areas after successful update
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};

// ✅ API function to delete an area
const deleteArea = async (id) => {
  const { data } = await axiosInstance.delete(`/areas/${id}`);
  return data;
};

// ✅ React Query hook for delete
export const useDeleteArea = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: deleteArea,
    onSuccess: () => {
      // Invalidate and refetch areas after successful deletion
      queryClient.invalidateQueries({ queryKey: ["areas"] });
    },
  });
};