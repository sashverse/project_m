import { FaBell, FaSearch, FaUserCircle } from "react-icons/fa";

const Topnavbar = () => {
  return (
    <div className="w-full h-16 bg-white shadow flex items-center justify-between px-6">

      {/* Left Section */}
      <div className="flex items-center gap-4">
        <h1 className="text-lg font-semibold text-gray-700">
          Admin Dashboard
        </h1>
      </div>

      {/* Middle Section - Search */}
      <div className="flex items-center bg-gray-100 px-3 py-2 rounded-md w-80">
        <FaSearch className="text-gray-500 mr-2" />
        <input
          type="text"
          placeholder="Search..."
          className="bg-transparent outline-none w-full text-sm"
        />
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Notifications */}
        <div className="relative cursor-pointer">
          <FaBell size={18} className="text-gray-600" />
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
            3
          </span>
        </div>

        {/* User */}
        <div className="flex items-center gap-2 cursor-pointer">
          <FaUserCircle size={26} className="text-gray-600" />
          <span className="text-sm text-gray-700">Admin</span>
        </div>

      </div>
    </div>
  );
};

export default Topnavbar;