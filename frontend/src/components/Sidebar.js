import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  InboxIcon,
  ChartBarIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon,
  EnvelopeIcon,
} from '@heroicons/react/24/outline';

const Sidebar = ({ isOpen, setIsOpen }) => {

  const navigation = [
    { name: 'Needs Reply', href: '/dashboard', icon: InboxIcon, exact: true },
    { name: 'Analytics', href: '/dashboard/analytics', icon: ChartBarIcon },
    { name: 'Settings', href: '/dashboard/settings', icon: Cog6ToothIcon },
  ];

  return (
    <>
      <div
        className={`fixed inset-y-0 left-0 z-50 bg-white border-r border-secondary-200 shadow-lg transition-all duration-300 ${
          isOpen ? 'w-64' : 'w-16'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-secondary-200 bg-gradient-to-r from-primary-600 to-primary-700">
            {isOpen ? (
              <>
                <div className="flex items-center gap-2">
                  <EnvelopeIcon className="w-6 h-6 text-white" />
                  <span className="font-semibold text-white">Email Triage</span>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-lg hover:bg-primary-500/30 transition-colors"
                >
                  <XMarkIcon className="w-5 h-5 text-white" />
                </button>
              </>
            ) : (
              <button
                onClick={() => setIsOpen(true)}
                className="p-1 rounded-lg hover:bg-primary-500/30 transition-colors"
              >
                <Bars3Icon className="w-6 h-6 text-white" />
              </button>
            )}
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-2 space-y-1 overflow-y-auto">
            {navigation.map((item) => (
              <NavLink
                key={item.name}
                to={item.href}
                end={item.exact}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-3 py-2 rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-50 text-primary-700 shadow-sm border border-primary-200'
                      : 'text-secondary-700 hover:bg-secondary-50 hover:text-primary-600'
                  }`
                }
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                {isOpen && <span className="font-medium">{item.name}</span>}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>
    </>
  );
};

export default Sidebar;
