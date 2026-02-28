import {BrowserRouter, Routes, Route} from "react-router-dom";
import Homepage from "../pages/homepage";
import Dashboard from "../pages/dashboard";

const AppRoutes = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
            <Route path="/" element={<Homepage/>}/>
            <Route path="/dashboard" element={<Dashboard/>}/>
        </Routes>
      </BrowserRouter>
    </div>
  )
}

export default AppRoutes;
