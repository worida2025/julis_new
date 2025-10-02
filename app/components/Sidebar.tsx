import React from 'react';
import { FaTachometerAlt, FaFolder, FaQuestionCircle, FaCog } from 'react-icons/fa';

const Sidebar = () => {
  return (
    <div className="w-1/5 bg-[#0d1117] text-white p-8">
      <h1 className="text-2xl font-bold mb-10">AI Generator</h1>
      <nav>
        <ul>
          <li className="mb-4">
            <a href="#" className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700 bg-blue-600">
              <FaTachometerAlt />
              <span className="ml-3">Dashboard</span>
            </a>
          </li>
          <li className="mb-4">
            <a href="#" className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700">
              <FaFolder />
              <span className="ml-3">Saved Projects</span>
            </a>
          </li>
          <li className="mb-4">
            <a href="#" className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700">
              <FaQuestionCircle />
              <span className="ml-3">Help</span>
            </a>
          </li>
          <li className="mb-4">
            <a href="#" className="flex items-center p-2 text-base font-normal text-gray-300 rounded-lg hover:bg-gray-700">
              <FaCog />
              <span className="ml-3">Settings</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default Sidebar;