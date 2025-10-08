import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Navbar from './components/shared/navbar'
import Login from './components/auth/Login'
import Signup from './components/auth/Signup'
import Home from './components/Home'
import { Toaster } from 'sonner'
import Jobs from './components/Jobs'
import Browse from './components/Browse'
import Profile from './components/profile'
import JobDescription from './components/JobDescription'
import ProtectedRoute from './components/shared/ProtectedRoute'
import Companies from './components/admin/Companies'

const appRouter = createBrowserRouter([
  {
    path: '/',
    element: <Home />
  },
  {
    path: '/login',
    element: <Login />
  },
  {
    path: '/signup',
    element: <Signup />
  },
  {
    path: '/jobs',
    element: <Jobs />
  },
  {
    path: '/browse',
    element: <Browse />
  },
  {
    path: '/profile',
    element: <Profile />
  },
  {
    path:"/admin/companies",
    element:<Companies/>
  },
  {
    path: '/description/:id',
    element: (
      <ProtectedRoute>
        <JobDescription />
      </ProtectedRoute>
    )
  },
  {
    path: '/profile',
    element: (
      <ProtectedRoute>
        <Profile />
      </ProtectedRoute>
    )
  },
])

function App() {
  return (
    <>
      <RouterProvider router={appRouter} />
      <Toaster richColors position="bottom-right" /> {/* 👈 this mounts sonner */}
    </>
  )
}

export default App
