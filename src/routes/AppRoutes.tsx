import {BrowserRouter, Routes, Route} from "react-router-dom";
import Homepage from "../pages/homepage";
import Dashboard from "../pages/dashboard";
import Login from "../components/Login";
import WebsiteLayout from "../layouts/websiteLayout";
import DashboardLayout from "../layouts/dashboardLayout";
import ProtectedRoute from "../protectedRoutes/ProtectedRoute";

const AppRoutes = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route element={<WebsiteLayout/>}>
              <Route path="/" element={<Homepage/>}/>
              <Route path="/login" element={<Login/>}/>
            </Route>

             <Route element={<DashboardLayout/>}>
              <Route path="/dashboard" element={
                <ProtectedRoute>
                <Dashboard/>
                
                </ProtectedRoute>
              }/>
              <Route path="/dashboard/users" element={<>welcome to users page</>}/>
              <Route path="/dashboard/students" element={<>welcome to students page</>}/>
            </Route>

        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default AppRoutes;
