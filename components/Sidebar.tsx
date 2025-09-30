
import React, { useState } from 'react';
import { CheckCircleIcon, ChatDotsIcon, ChevronRightIcon, PencilSquareIcon, CardChecklistIcon } from './icons';

interface NavLinkProps {
  href: string;
  icon: React.ReactNode;
  text: string;
}

const NavLink: React.FC<NavLinkProps> = ({ href, icon, text }) => (
  <li>
    <a href={href} className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors duration-200">
      {icon}
      <span className="ml-3 font-medium">{text}</span>
    </a>
  </li>
);

interface CollapseMenuProps {
  icon: React.ReactNode;
  text: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}

const CollapseMenu: React.FC<CollapseMenuProps> = ({ icon, text, children, defaultOpen = false }) => {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <li>
      <button
        type="button"
        className="flex items-center w-full p-2 text-base text-gray-700 transition duration-200 rounded-lg group hover:bg-gray-200"
        onClick={() => setIsOpen(!isOpen)}
      >
        {icon}
        <span className="flex-1 ml-3 text-left whitespace-nowrap font-medium">{text}</span>
        <ChevronRightIcon className={`w-5 h-5 transition-transform duration-200 ${isOpen ? 'rotate-90' : ''}`} />
      </button>
      <ul className={`py-2 space-y-2 ${isOpen ? 'block' : 'hidden'}`}>
        {children}
      </ul>
    </li>
  );
};

const Sidebar: React.FC = () => {
  return (
    <aside className="fixed top-14 left-0 z-40 w-64 h-screen transition-transform -translate-x-full md:translate-x-0" aria-label="Sidebar">
      <div className="h-full px-3 py-4 overflow-y-auto bg-gray-100 border-r border-gray-200">
        <ul className="space-y-2 font-medium">
          <NavLink href="#learning-objectives" icon={<CheckCircleIcon className="w-6 h-6 text-gray-500" />} text="I. Learning Objectives" />

          <CollapseMenu icon={<ChatDotsIcon className="w-6 h-6 text-gray-500" />} text="II. Discussion" defaultOpen={true}>
            <CollapseMenu icon={<span className="font-bold ml-4">A.</span>} text="Core HTML & DOM">
              <ul className="pl-6 space-y-2">
                <li><a href="#php-js-relationship" className="block p-2 text-sm text-gray-600 rounded-lg hover:bg-gray-200">1. PHP/JS Relationship</a></li>
                <li><a href="#deeper-dive-dom" className="block p-2 text-sm text-gray-600 rounded-lg hover:bg-gray-200">2. Deeper Dive into DOM</a></li>
                <li><a href="#common-elements" className="block p-2 text-sm text-gray-600 rounded-lg hover:bg-gray-200">3. Common Elements</a></li>
              </ul>
            </CollapseMenu>
            <li className="pl-4">
              <a href="#user-input" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-200">
                <span className="font-bold">B.</span>
                <span className="ml-3">User Input & Events</span>
              </a>
            </li>
            <li className="pl-4">
              <a href="#data-binding" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-200">
                <span className="font-bold">C.</span>
                <span className="ml-3">Data Binding</span>
              </a>
            </li>
            <li className="pl-4">
              <a href="#error-handling" className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-gray-200">
                <span className="font-bold">D.</span>
                <span className="ml-3">Error Handling</span>
              </a>
            </li>
          </CollapseMenu>

          <NavLink href="#activities" icon={<PencilSquareIcon className="w-6 h-6 text-gray-500" />} text="III. Activities" />
          <NavLink href="#assessment" icon={<CardChecklistIcon className="w-6 h-6 text-gray-500" />} text="IV. Assessment" />
        </ul>
      </div>
    </aside>
  );
};

export default Sidebar;
