import { Button } from "@/components/ui/button"
import { AuthPage } from "./pages/AuthPage"
import { Toaster } from "./components/ui/sonner"
// import Header from "./components/Header";
import { Header } from "./components/Header";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import MainLayout from "./layout/MainLayout";
import ProtectedRoute from "./components/protectedRoutes";
const appRouter= createBrowserRouter([
  {
    path:"/",
    element:<MainLayout/>,
    children:[
      {
        path:'/',
        element:(
          <ProtectedRoute>
            
          </ProtectedRoute>
        )
      },
      {
        path:"authenticate",
        element: <AuthPage/>
      }
    ]
  }
])

function App() {
  return (
    <div>
      {/* <AuthPage/> */}
      <RouterProvider router={appRouter}/>
      <Toaster richColors/>
    </div>
    
  )
}

export default App