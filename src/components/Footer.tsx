import React from "react";
import {
  FiBookOpen,
  FiMail,
  FiPhone,
  FiMapPin,
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiInstagram,
} from "react-icons/fi";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6">

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          {/* Brand */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-indigo-600 p-2 rounded-lg text-white">
                <FiBookOpen size={20} />
              </div>
              <h2 className="text-xl font-semibold text-white">
                LearnSphere LMS
              </h2>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Empowering learners worldwide with modern, scalable,
              and industry-ready courses.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-indigo-400 cursor-pointer transition">
                Dashboard
              </li>
              <li className="hover:text-indigo-400 cursor-pointer transition">
                Courses
              </li>
              <li className="hover:text-indigo-400 cursor-pointer transition">
                My Learning
              </li>
              <li className="hover:text-indigo-400 cursor-pointer transition">
                Reports
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              <li className="hover:text-indigo-400 cursor-pointer transition">
                Help Center
              </li>
              <li className="hover:text-indigo-400 cursor-pointer transition">
                Privacy Policy
              </li>
              <li className="hover:text-indigo-400 cursor-pointer transition">
                Terms & Conditions
              </li>
              <li className="hover:text-indigo-400 cursor-pointer transition">
                Contact Us
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center space-x-2">
                <FiMail size={16} />
                <span>support@learnsphere.com</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiPhone size={16} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-center space-x-2">
                <FiMapPin size={16} />
                <span>Hyderabad, India</span>
              </li>
            </ul>

            {/* Social Icons */}
            <div className="flex space-x-4 mt-5">
              <FiFacebook className="cursor-pointer hover:text-indigo-400 transition" />
              <FiTwitter className="cursor-pointer hover:text-indigo-400 transition" />
              <FiLinkedin className="cursor-pointer hover:text-indigo-400 transition" />
              <FiInstagram className="cursor-pointer hover:text-indigo-400 transition" />
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} LearnSphere LMS. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;