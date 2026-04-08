import React from 'react';
import { Link } from 'react-router-dom';
import {
  LayoutDashboard, ShieldCheck, Users, FileText, Settings, LogOut
} from 'lucide-react';
import logoCareCV from '../../assets/Logo.jpg';

const AdminSidebar = ({ activeTab, setActiveTab }) => {
  return (
    <aside className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white flex flex-col h-screen shadow-xl border-r border-gray-700">
      {/* Logo Section */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-3">
          <img src={logoCareCV} alt="CareCV Logo" className="h-10 w-10 rounded-lg shadow-md" />
          <div className="flex flex-col">
            <span className="text-xl font-bold tracking-tight">Admin</span>
            <span className="text-xs text-gray-400 font-medium">Panel</span>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-4 py-6 space-y-1">
        <button
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
            activeTab === 'dashboard' 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'text-gray-300 hover:bg-gray-700/50'
          }`}
          onClick={() => setActiveTab('dashboard')}
        >
          <LayoutDashboard size={20} />
          <span className="font-medium">Dashboard</span>
        </button>

        <button
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
            activeTab === 'recruiter' 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'text-gray-300 hover:bg-gray-700/50'
          }`}
          onClick={() => setActiveTab('recruiter')}
        >
          <ShieldCheck size={20} />
          <span className="font-medium">Recruiter Approval</span>
        </button>

        <button
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
            activeTab === 'users' 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'text-gray-300 hover:bg-gray-700/50'
          }`}
          onClick={() => setActiveTab('users')}
        >
          <Users size={20} />
          <span className="font-medium">User Management</span>
        </button>

        <button
          className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
            activeTab === 'applications' 
              ? 'bg-blue-600 text-white shadow-lg' 
              : 'text-gray-300 hover:bg-gray-700/50'
          }`}
          onClick={() => setActiveTab('applications')}
        >
          <FileText size={20} />
          <span className="font-medium">Applications</span>
        </button>

        <button className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-700/50 transition-all duration-200">
          <Settings size={20} />
          <span className="font-medium">Settings</span>
        </button>
      </nav>

      {/* Footer - User Profile */}
      <div className="p-4 border-t border-gray-700 bg-gray-800/50">
        <div className="flex items-center space-x-3 mb-4 p-3 rounded-lg hover:bg-gray-700/30 transition-colors">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center font-bold text-sm shadow-md">
            AD
          </div>
          <div className="flex-1">
            <div className="font-medium text-sm">Admin User</div>
            <div className="text-xs text-gray-400">admin@system.com</div>
          </div>
        </div>
        <Link
          to="/dang-nhap"
          className="w-full flex items-center space-x-3 px-4 py-2 text-gray-300 hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-all duration-200"
        >
          <LogOut size={18} />
          <span>Sign Out</span>
        </Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;