import { useParams } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { useCategories, useUpdateCategory } from '../api';
import { CategoryForm } from '../components/CategoryForm';

export function CategoryEditPage(): ReactElement {
	const { categoryId } = useParams({ from: '/categories/$categoryId' });
	const { data: categories, isLoading, isError } = useCategories();
	const updateMutation = useUpdateCategory();

	if (isLoading) return <div className="p-4">Loading...</div>;

	const category = categories?.find((item) => item.id === Number(categoryId));
	if (isError || !category) return <div className="p-4">Категорію не знайдено</div>;

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Редагування: {category.categoryName}</h1>
			<CategoryForm
				defaultValues={{ categoryName: category.categoryName, description: category.description ?? '' }}
				submitLabel="Зберегти"
				isPending={updateMutation.isPending}
				onSubmit={(data) =>
					updateMutation.mutate({
						id: category.id,
						data: { name: data.categoryName, description: data.description || undefined },
					})
				}
			/>
			{updateMutation.isError && <p className="mt-2 text-red-500">Помилка: {updateMutation.error.message}</p>}
		</div>
	);
}