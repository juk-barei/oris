import { createFileRoute } from '@tanstack/react-router';
import { CatalogPage } from '@/components/organisms/catalog';

export const Route = createFileRoute('/games/')({
  component: CatalogPage,
});
