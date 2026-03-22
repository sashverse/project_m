import {BrowserRouter, Routes, Route} from "react-router-dom";
import Homepage from "../pages/homepage";
import WebsiteLayout from "../layouts/websiteLayout";
import DashboardLayout from "../layouts/dashboardLayout";
import ProtectedRoute from "../protectedRoutes/ProtectedRoute";
import About from "../pages/about";
import Services from "../pages/services";
import { lazy, Suspense } from "react";
import { ErrorBoundary } from "react-error-boundary";
import Dashboard from "../pages/dashboard";


const ErrorComponent = () => {
  return <> error appeared</>
};



const AppRoutes = () => {

  // const Dashboard = lazy(()=>import("../pages/dashboard"));
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route element={<WebsiteLayout/>}>
              <Route path="/" element={<Homepage/>}/>
              <Route path="/about" element={<About/>}/>
              <Route path="/services" element={<Services/>}/>
            </Route>

             <Route element={<DashboardLayout/>}>
              <Route path="/dashboard" element={
                <ErrorBoundary FallbackComponent={ErrorComponent}>
                 <Dashboard/>
                </ErrorBoundary>
                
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
