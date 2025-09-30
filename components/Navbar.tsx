
import React from 'react';
import { GlobeIcon } from './icons';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-gray-800 text-white fixed top-0 left-0 right-0 z-50 shadow-md">
      <div className="container mx-auto px-4">
        <div className="flex items-center h-14">
          <a className="text-lg font-semibold flex items-center" href="#">
            <GlobeIcon className="h-6 w-6 mr-2" />
            Module 2: Web-based Applications
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
