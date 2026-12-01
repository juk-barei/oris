import { createRootRoute, Outlet } from '@tanstack/react-router';
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
import { Toaster } from 'sonner';
import { LanguageProvider } from '@/i18n';

const RootLayout = () => (
  <LanguageProvider>
    <Outlet />
    <Toaster richColors position="top-right" />
    <TanStackRouterDevtools />
  </LanguageProvider>
);

export const Route = createRootRoute({ component: RootLayout });
