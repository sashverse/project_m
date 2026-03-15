import { Outlet } from "react-router-dom"
import Sidebar from "../components/dashboard/Sidebar";
import Topnavbar from "../components/dashboard/Topnavbar";

const DashboardLayout = () => {
    return(
        <>
        <Topnavbar/>
        <div className="flex">
        <Sidebar/>
        <Outlet/>
        </div>
        </>
    )
};

export default DashboardLayout;