import React from 'react';
import { 
  LayoutDashboard, 
  Lightbulb, 
  FolderKanban, 
  Bot, 
  Users, 
  Settings,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import { ViewType } from '../App';

interface SidebarProps {
  currentView: ViewType;
  setCurrentView: (view: ViewType) => void;
  sidebarOpen: boolean;
}

const Sidebar: React.FC<SidebarProps> = ({ currentView, setCurrentView, sidebarOpen }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'ideas', label: 'Ideas', icon: Lightbulb },
    { id: 'projects', label: 'Projects', icon: FolderKanban },
    { id: 'ai-assistant', label: 'AI Assistant', icon: Bot },
    { id: 'collaboration', label: 'Team', icon: Users },
  ] as const;

  return (
    <aside className={`fixed left-0 top-16 h-[calc(100vh-4rem)] bg-white border-r border-slate-200 transition-all duration-300 z-30 ${
      sidebarOpen ? 'w-64' : 'w-16'
    }`}>
      <div className="flex flex-col h-full">
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            
            return (
              <button
                key={item.id}
                onClick={() => setCurrentView(item.id as ViewType)}
                className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-all duration-200 ${
                  isActive 
                    ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-blue-500/25' 
                    : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                <Icon size={20} className={isActive ? 'text-white' : ''} />
                {sidebarOpen && (
                  <span className="font-medium">{item.label}</span>
                )}
              </button>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-slate-200">
          <button className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors text-slate-600 hover:bg-slate-100 hover:text-slate-900`}>
            <Settings size={20} />
            {sidebarOpen && <span className="font-medium">Settings</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;