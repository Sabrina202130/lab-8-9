import { createFileRoute } from '@tanstack/react-router';

import { CategoryEditPage } from '../../features/categories/pages/CategoryEditPage';

export const Route = createFileRoute('/categories/$categoryId')({
  component: CategoryEditPage,
});