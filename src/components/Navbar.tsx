import React, { useContext, useState } from "react";
import {
  FiMenu,
  FiX,
  FiBookOpen,
  FiHome,
  FiBarChart2,
  FiUser,
  FiLogIn,
} from "react-icons/fi";
import { MyContext } from "../pages/homepage";


const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const contextData = useContext(MyContext) as any;

  console.log(contextData);

  return (
    <nav className="bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex justify-between items-center h-16">

          {/* Logo Section */}
          <div className="flex items-center space-x-3">
            <div className="bg-indigo-600 p-2 rounded-lg text-white">
              <FiBookOpen size={20} />
            </div>
            <span className="text-xl font-semibold text-gray-800 tracking-wide">
              LearnSphere LMS
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8 text-gray-600 font-medium">
          

            <a
              href="#"
              className="flex items-center space-x-2 hover:text-indigo-600 transition"
            >
              <FiBookOpen size={18} />
              <span>Courses</span>
            </a>

              <a
              href="/login"
              className="flex items-center space-x-2 hover:text-indigo-600 transition"
            >
              <FiLogIn size={18} />
              <span>Login</span>
            </a>

            <a
              href="/register"
              className="flex items-center space-x-2 hover:text-indigo-600 transition"
            >
              <FiUser size={18} />
              <span>Register</span>
            </a>
          </div>

         

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)}>
              {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t shadow-sm px-6 py-4 space-y-4">
          <a
            href="#"
            className="flex items-center space-x-2 hover:text-indigo-600"
          >
            <FiHome size={18} />
            <span>Dashboard</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 hover:text-indigo-600"
          >
            <FiBookOpen size={18} />
            <span>Courses</span>
          </a>

          <a
            href="#"
            className="flex items-center space-x-2 hover:text-indigo-600"
          >
            <FiBarChart2 size={18} />
            <span>Reports</span>
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;