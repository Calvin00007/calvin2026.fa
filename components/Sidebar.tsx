
import React from 'react';
import { Icons } from '../constants';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
  username: string;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, onLogout, username }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <Icons.Report /> },
    { id: 'car', label: 'Cars', icon: <Icons.Car /> },
    { id: 'services', label: 'Services', icon: <Icons.Service /> },
    { id: 'record', label: 'Service Records', icon: <Icons.Record /> },
    { id: 'payment', label: 'Payments', icon: <Icons.Payment /> },
    { id: 'reports', label: 'Reports', icon: <Icons.Report /> },
  ];

  return (
    <aside className="w-64 bg-emerald-900 text-white flex flex-col hidden md:flex">
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-tight">SmartPark</h1>
        <p className="text-emerald-400 text-xs font-medium uppercase mt-1">CRPM System</p>
      </div>
      
      <nav className="flex-1 mt-4">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-6 py-4 transition-colors ${
              activeTab === item.id 
                ? 'bg-emerald-800 border-l-4 border-emerald-400' 
                : 'hover:bg-emerald-800/50'
            }`}
          >
            {item.icon}
            <span className="font-medium">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="p-6 border-t border-emerald-800">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-8 h-8 rounded-full bg-emerald-400 flex items-center justify-center text-emerald-900 font-bold">
            {username[0].toUpperCase()}
          </div>
          <div>
            <p className="text-sm font-semibold truncate">{username}</p>
            <p className="text-xs text-emerald-400">Chief Mechanic</p>
          </div>
        </div>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-2 text-sm font-medium text-emerald-200 hover:text-white hover:bg-emerald-800 rounded-lg transition-colors"
        >
          <Icons.Logout />
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
