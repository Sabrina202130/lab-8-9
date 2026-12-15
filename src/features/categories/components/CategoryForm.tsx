import { zodResolver } from '@hookform/resolvers/zod';
import type { ReactElement } from 'react';
import { useForm } from 'react-hook-form';

import { type CategoryFormData, categorySchema } from '../schema';

interface CategoryFormProps {
  defaultValues?: CategoryFormData;
  isPending: boolean;
  submitLabel: string;
  onSubmit: (data: CategoryFormData) => void;
}

export function CategoryForm({ defaultValues, isPending, submitLabel, onSubmit }: CategoryFormProps): ReactElement {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CategoryFormData>({
    resolver: zodResolver(categorySchema),
    defaultValues,
  });

  return (
    <form className="space-y-4" onSubmit={(event) => void handleSubmit(onSubmit)(event)}>
      <div>
        <label className="block font-medium" htmlFor="categoryName">
          Название
        </label>
        <input id="categoryName" {...register('categoryName')} className="w-full rounded border p-2" />
        {errors.categoryName && <p className="mt-1 text-sm text-red-500">{errors.categoryName.message}</p>}
      </div>

      <div>
        <label className="block font-medium" htmlFor="description">
          Описание
        </label>
        <input id="description" {...register('description')} className="w-full rounded border p-2" />
        {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>}
      </div>

      <button
        className="rounded bg-green-500 px-4 py-2 text-white hover:bg-green-600 disabled:bg-gray-400"
        disabled={isPending}
        type="submit"
      >
        {isPending ? 'Сохранение...' : submitLabel}
      </button>
    </form>
  );
}