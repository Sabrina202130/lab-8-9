import { Link } from '@tanstack/react-router';
import type { ReactElement } from 'react';

import { useCategories, useDeleteCategory } from '../api';

export function CategoriesListPage(): ReactElement {
	const { data: categories, isLoading, isError, error } = useCategories();
	const deleteMutation = useDeleteCategory();

	if (isLoading) return <div className="p-4">Loading...</div>;
	if (isError) return <div className="p-4">Error loading categories: {error.message}</div>;

	return (
		<div className="p-4">
			<h1 className="mb-4 text-2xl font-bold">Categories</h1>
			<Link to="/categories/new" className="mb-4 inline-block rounded bg-blue-500 px-4 py-2 text-white">
				Створити категорію
			</Link>
			<table className="min-w-full">
				<thead>
					<tr>
						<th className="border-b px-4 py-2 text-left">Name</th>
						<th className="border-b px-4 py-2 text-left">Description</th>
						<th className="border-b px-4 py-2 text-left">Products</th>
						<th className="border-b px-4 py-2" />
						<th className="border-b px-4 py-2" />
					</tr>
				</thead>
				<tbody>
					{categories?.map((category) => (
						<tr key={category.id}>
							<td className="border-b px-4 py-2">{category.categoryName}</td>
							<td className="border-b px-4 py-2">{category.description ?? '—'}</td>
							<td className="border-b px-4 py-2">{category.products.length}</td>
							<td className="border-b px-4 py-2">
								<Link
									to="/categories/$categoryId"
									params={{ categoryId: String(category.id) }}
									className="text-indigo-600"
								>
									Редагувати
								</Link>
							</td>
							<td className="border-b px-4 py-2">
								<button
									type="button"
									disabled={deleteMutation.isPending}
									onClick={() => {
										if (window.confirm(`Видалити категорію «${category.categoryName}»?`)) {
											deleteMutation.mutate(category.id);
										}
									}}
									className="text-red-600"
								>
									Видалити
								</button>
							</td>
						</tr>
					))}
				</tbody>
			</table>
		</div>
	);
}