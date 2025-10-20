import { Route, Routes } from "react-router"
import MainLayout from "../Layout/MainLayout"
import Home from "../Pages/Home"

function AppRoute() {
 

  return ( 
    <>
    
    <Routes>
          <Route path="/" element={<MainLayout></MainLayout>}>
              <Route index element ={<Home></Home>}></Route>
          </Route>
    </Routes>
   
    </>
  )
}

export default AppRoute
