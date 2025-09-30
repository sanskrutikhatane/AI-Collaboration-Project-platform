import React from 'react';
import { Menu, Search, Bell, User, Zap } from 'lucide-react';
import { ViewType } from '../App';

interface HeaderProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
  currentView: ViewType;
}

const Header: React.FC<HeaderProps> = ({ sidebarOpen, setSidebarOpen, currentView }) => {
  const getViewTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Dashboard';
      case 'ideas': return 'Ideas & Brainstorming';
      case 'projects': return 'Project Management';
      case 'ai-assistant': return 'AI Assistant';
      case 'collaboration': return 'Team Collaboration';
      default: return 'Dashboard';
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/90 backdrop-blur-md border-b border-slate-200 z-40">
      <div className="flex items-center justify-between h-16 px-6">
        <div className="flex items-center space-x-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <Menu size={20} className="text-slate-600" />
          </button>
          
          <div className="flex items-center space-x-3">
            <div className="flex items-center justify-center w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg">
              <Zap size={18} className="text-white" />
            </div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              IdeaFlow
            </h1>
          </div>
          
          <div className="hidden md:block text-slate-400">|</div>
          <h2 className="hidden md:block text-lg font-semibold text-slate-700">
            {getViewTitle()}
          </h2>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative hidden sm:block">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search projects, ideas..."
              className="pl-10 pr-4 py-2 w-64 bg-slate-100 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>
          
          <button className="relative p-2 rounded-lg hover:bg-slate-100 transition-colors">
            <Bell size={20} className="text-slate-600" />
            <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></span>
          </button>
          
          <div className="flex items-center space-x-3 pl-3 border-l border-slate-200">
            <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center">
              <User size={16} className="text-white" />
            </div>
            <div className="hidden sm:block">
              <div className="text-sm font-medium text-slate-700">Alex Chen</div>
              <div className="text-xs text-slate-500">Team Lead</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;