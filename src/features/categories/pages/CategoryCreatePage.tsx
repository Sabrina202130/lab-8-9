import type { ReactElement } from 'react';

import { useCreateCategory } from '../api';
import { CategoryForm } from '../components/CategoryForm';

export function CategoryCreatePage(): ReactElement {
	const createMutation = useCreateCategory();

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Нова категорія</h1>
			<CategoryForm
				submitLabel="Створити"
				isPending={createMutation.isPending}
				onSubmit={(data) =>
					createMutation.mutate({
						name: data.categoryName,
						description: data.description || undefined,
					})
				}
			/>
			{createMutation.isError && <p className="mt-2 text-red-500">Помилка: {createMutation.error.message}</p>}
		</div>
	);
}