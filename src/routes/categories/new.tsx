import { createFileRoute } from '@tanstack/react-router';

import { CategoryCreatePage } from '../../features/categories/pages/CategoryCreatePage';

export const Route = createFileRoute('/categories/new')({
  component: CategoryCreatePage,
});