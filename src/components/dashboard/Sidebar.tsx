import {
  FaHome,
  FaUsers,
  FaChartBar,
  FaFileAlt,
  FaShieldAlt,
  FaCog,
  FaSignOutAlt
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {

  const menuItems = [
    { name: "Dashboard", icon: FaHome, path:"/dashboard" },
    { name: "Users", icon: FaUsers, path:"/dashboard/users" },
    { name: "Reports", icon: FaFileAlt, path:"/dashboard/users" },
    { name: "Analytics", icon: FaChartBar, path:"/dashboard/users" },
    { name: "Security", icon: FaShieldAlt, path:"/dashboard/users" },
    { name: "Settings", icon: FaCog, path:"/dashboard/users" },
    { name: "Logout", icon: FaSignOutAlt, path:"/dashboard/users" }
  ];

  const navigate = useNavigate();

  const handlePath = (path:any) => {
    navigate(`${path}`)
  };

  return (
    <div className="h-screen w-64 bg-[#0A2540] text-white flex flex-col">

      {/* Logo / Title */}
      <div className="p-6 text-xl font-semibold border-b border-blue-900">
        Admin Panel
      </div>

      {/* Menu */}
      <div className="flex-1 p-4 space-y-2">

        {menuItems.map((item, index) => {
          const Icon = item.icon;

          return (
            <div
              key={index}
              onClick={()=>handlePath(item.path)}
              className="flex items-center gap-3 p-3 rounded-lg cursor-pointer hover:bg-blue-800 transition duration-200"
            >
              <Icon size={18} />
              <span className="text-sm">{item.name}</span>
            </div>
          );
        })}

      </div>

    </div>
  );
};

export default Sidebar;