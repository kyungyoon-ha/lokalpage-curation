import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

export const useCurations = () => {
  return useQuery({
    queryKey: ["curations"],
    queryFn: async (): Promise<Curation[]> => {
      const response = await fetch("/api/curations");
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error);
      }
      return data.data;
    },
  });
};

export const useCuration = (id: string) => {
  return useQuery({
    queryKey: ["curation", id],
    queryFn: async (): Promise<Curation> => {
      const response = await fetch(`/api/curations/${id}`);
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error);
      }
      return data.data;
    },
    enabled: !!id,
  });
};

export const useCreateCuration = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (curation: CreateCurationRequest): Promise<Curation> => {
      const response = await fetch("/api/curations", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(curation),
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error);
      }
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["curations"] });
    },
  });
};

export const useUpdateCuration = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      ...updateData
    }: UpdateCurationRequest): Promise<Curation> => {
      const response = await fetch(`/api/curations/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(updateData),
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error);
      }
      return data.data;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["curations"] });
      queryClient.invalidateQueries({ queryKey: ["curation", data.id] });
    },
  });
};

export const useDeleteCuration = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string): Promise<boolean> => {
      const response = await fetch(`/api/curations/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      if (!data.success) {
        throw new Error(data.error);
      }
      return true;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["curations"] });
    },
  });
};
