import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useNavigate } from '@tanstack/react-router';

import apiClient from '../../lib/axios';

import type { ApiResponse, Category } from './types';

export interface CategoryInput {
  name: string;
  description?: string;
}

type CategoryWithoutProducts = Omit<Category, 'products'>;

const getCategories = async (): Promise<Array<Category>> => {
  const response = await apiClient.get<ApiResponse<Array<Category>>>('/categories');
  return response.data.data;
};

const createCategory = async (input: CategoryInput): Promise<CategoryWithoutProducts> => {
  const response = await apiClient.post<ApiResponse<CategoryWithoutProducts>>('/categories', input);
  return response.data.data;
};

const updateCategory = async ({
  id,
  data,
}: {
  id: number;
  data: Partial<CategoryInput>;
}): Promise<CategoryWithoutProducts> => {
  const response = await apiClient.patch<ApiResponse<CategoryWithoutProducts>>(`/categories/${id}`, data);
  return response.data.data;
};

const deleteCategory = async (id: number): Promise<void> => {
  await apiClient.delete(`/categories/${id}`);
};

export const useCategories = () => useQuery({ queryKey: ['categories'], queryFn: getCategories });

export const useCreateCategory = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: createCategory,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['categories'] });
      void navigate({ to: '/categories' });
    },
  });
};

export const useUpdateCategory = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: updateCategory,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['categories'] });
      void navigate({ to: '/categories' });
    },
  });
};

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteCategory,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['categories'] });
    },
  });
};