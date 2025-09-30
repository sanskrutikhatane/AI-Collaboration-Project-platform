import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import Ideas from './components/Ideas';
import Projects from './components/Projects';
import AIAssistant from './components/AIAssistant';
import Collaboration from './components/Collaboration';
import Header from './components/Header';

export type ViewType = 'dashboard' | 'ideas' | 'projects' | 'ai-assistant' | 'collaboration';

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'ideas':
        return <Ideas />;
      case 'projects':
        return <Projects />;
      case 'ai-assistant':
        return <AIAssistant />;
      case 'collaboration':
        return <Collaboration />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      <Header 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen}
        currentView={currentView}
      />
      
      <div className="flex">
        <Sidebar 
          currentView={currentView}
          setCurrentView={setCurrentView}
          sidebarOpen={sidebarOpen}
        />
        
        <main className={`flex-1 transition-all duration-300 ${
          sidebarOpen ? 'ml-64' : 'ml-16'
        } pt-16`}>
          <div className="p-6">
            {renderView()}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;