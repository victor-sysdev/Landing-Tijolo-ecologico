import { createBrowserRouter } from 'react-router-dom';
import { SiteLayout } from '@/components/layout';
import { HomePage, NotFoundPage, SupportPage } from '@/pages';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <SiteLayout />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'apoiar',
        element: <SupportPage />,
      },
      {
        path: '*',
        element: <NotFoundPage />,
      },
    ],
  },
]);
