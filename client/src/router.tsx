import { createBrowserRouter } from 'react-router-dom'
import { RootLayout } from './components/layout/RootLayout'
import { ConsultsFormPage } from './pages/ConsultsFormPage'
import { ConsultsResultsPage } from './pages/ConsultsResultsPage'
import { ConsultsHistoryPage } from './pages/ConsultsHistoryPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <ConsultsFormPage />,
      },
      {
        path: '/resultado/:id',
        element: <ConsultsResultsPage />,
      },
      {
        path: '/historico',
        element: <ConsultsHistoryPage />,
      },
    ],
  },
])
