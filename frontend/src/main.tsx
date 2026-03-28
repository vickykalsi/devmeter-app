import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ErrorBoundary from './errors/ErrorBoundary'
import ErrorComponent from './errors/ErrorComponent'
import { RouterProvider, createBrowserRouter } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import LoginPage from './components/LoginPage'
import SignupPage from './components/SignupPage'
import EditPage from './components/EditPage'
import ApiPage from './components/ApiPage'
import Layout from './components/Layout'
import "./index.css"

const router = createBrowserRouter([{
  path: "/",
  element: <Layout />,
  errorElement: <ErrorComponent />,
  children: [{
    index:true,
    element:<LoginPage/>
  },{
    path: "signup",
    element: <SignupPage />
  }, {
    path: "edit",
    element: <EditPage />
  }, {
    path: "api",
    element: <ApiPage />
  }]
}])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Toaster />
    <ErrorBoundary>
      <RouterProvider router={router} />
    </ErrorBoundary>
  </StrictMode>,
)
