import './App.css'
import Home from './pages/Home'
import Navbar from './components/Navbar'
import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom'

const AppLayout = () => (
  <>
    <Navbar />
    <Outlet />
  </>
);

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    children: [
      {
        path: "/",
        element: <Home />
      }
    ]
  }
]);

function App() {

  return (
    <RouterProvider router={router} />
  )
}

export default App
