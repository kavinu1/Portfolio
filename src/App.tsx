import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { createBrowserRouter, RouterProvider } from 'react-router'
import { Layout } from './components/Layout'
import { RouteError } from './components/RouteError'

const router = createBrowserRouter([
  {
    element: <Layout />,
    errorElement: <RouteError />,
    HydrateFallback: () => null,
    children: [
      { index: true, lazy: async () => ({ Component: (await import('./pages/Home')).Home }) },
      { path: 'journey', lazy: async () => ({ Component: (await import('./pages/Journey')).Journey }) },
      { path: 'experience', lazy: async () => ({ Component: (await import('./pages/Experience')).Experience }) },
      { path: 'projects', lazy: async () => ({ Component: (await import('./pages/Projects')).Projects }) },
      {
        path: 'projects/:slug',
        lazy: async () => ({ Component: (await import('./pages/ProjectDetail')).ProjectDetail }),
      },
      {
        path: 'certifications',
        lazy: async () => ({ Component: (await import('./pages/Certifications')).Certifications }),
      },
      { path: 'contact', lazy: async () => ({ Component: (await import('./pages/Contact')).Contact }) },
      { path: '*', lazy: async () => ({ Component: (await import('./pages/NotFound')).NotFound }) },
    ],
  },
])

export function App() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user">
        <RouterProvider router={router} />
      </MotionConfig>
    </LazyMotion>
  )
}
