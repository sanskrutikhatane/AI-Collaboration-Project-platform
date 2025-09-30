import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  Users, 
  Clock, 
  MoreHorizontal,
  Target,
  TrendingUp,
  AlertTriangle
} from 'lucide-react';

const Projects: React.FC = () => {
  const [view, setView] = useState<'grid' | 'list'>('grid');

  const projects = [
    {
      id: 1,
      name: 'Mobile App Redesign',
      description: 'Complete overhaul of the mobile application UI/UX with modern design principles.',
      progress: 75,
      status: 'on-track',
      priority: 'high',
      dueDate: '2024-02-15',
      teamSize: 5,
      tasksCompleted: 18,
      totalTasks: 24,
      budget: '$45,000',
      category: 'Design'
    },
    {
      id: 2,
      name: 'AI Integration Platform',
      description: 'Development of AI-powered features for enhanced user experience and automation.',
      progress: 45,
      status: 'at-risk',
      priority: 'high',
      dueDate: '2024-03-01',
      teamSize: 3,
      tasksCompleted: 9,
      totalTasks: 20,
      budget: '$75,000',
      category: 'Development'
    },
    {
      id: 3,
      name: 'Website Performance Optimization',
      description: 'Improve site speed, SEO rankings, and overall user experience metrics.',
      progress: 90,
      status: 'ahead',
      priority: 'medium',
      dueDate: '2024-01-30',
      teamSize: 4,
      tasksCompleted: 27,
      totalTasks: 30,
      budget: '$25,000',
      category: 'Development'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ahead': return 'bg-green-100 text-green-800 border-green-200';
      case 'on-track': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'at-risk': return 'bg-orange-100 text-orange-800 border-orange-200';
      case 'delayed': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-slate-100 text-slate-800 border-slate-200';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'text-red-600';
      case 'medium': return 'text-yellow-600';
      case 'low': return 'text-green-600';
      default: return 'text-slate-600';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Project Management</h1>
          <p className="text-slate-600 mt-1">Monitor progress, manage resources, and track deliverables.</p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200 flex items-center space-x-2">
          <Plus size={18} />
          <span>New Project</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
          <div className="flex items-center space-x-4">
            <div className="relative">
              <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search projects..."
                className="pl-10 pr-4 py-2 w-64 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <Filter size={18} className="text-slate-600" />
              <span>Filter</span>
            </button>
          </div>
          <div className="flex items-center space-x-2">
            <button
              onClick={() => setView('grid')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                view === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              Grid
            </button>
            <button
              onClick={() => setView('list')}
              className={`px-3 py-2 rounded-lg transition-colors ${
                view === 'list' ? 'bg-blue-100 text-blue-600' : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              List
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-blue-600 text-sm font-medium">Total Projects</p>
                <p className="text-2xl font-bold text-blue-900">12</p>
              </div>
              <Target className="text-blue-600" size={24} />
            </div>
          </div>
          <div className="bg-gradient-to-r from-green-50 to-green-100 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-600 text-sm font-medium">On Track</p>
                <p className="text-2xl font-bold text-green-900">8</p>
              </div>
              <TrendingUp className="text-green-600" size={24} />
            </div>
          </div>
          <div className="bg-gradient-to-r from-orange-50 to-orange-100 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-orange-600 text-sm font-medium">At Risk</p>
                <p className="text-2xl font-bold text-orange-900">3</p>
              </div>
              <AlertTriangle className="text-orange-600" size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className={view === 'grid' ? 'grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6' : 'space-y-4'}>
        {projects.map((project) => (
          <div key={project.id} className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-slate-900">{project.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(project.status)}`}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-slate-600 text-sm mb-3">{project.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-500 mb-4">
                    <span className="flex items-center space-x-1">
                      <span className={`w-2 h-2 rounded-full ${getPriorityColor(project.priority)}`}></span>
                      <span className="capitalize">{project.priority} Priority</span>
                    </span>
                    <span>{project.category}</span>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-slate-600">
                  <MoreHorizontal size={20} />
                </button>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-slate-700">Progress</span>
                    <span className="text-sm font-medium text-slate-900">{project.progress}%</span>
                  </div>
                  <div className="w-full bg-slate-200 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${project.progress}%` }}
                    ></div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div className="flex items-center space-x-2 text-slate-600">
                    <Users size={14} />
                    <span>{project.teamSize} members</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-600">
                    <Calendar size={14} />
                    <span>Due {project.dueDate}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-slate-600">
                    <Clock size={14} />
                    <span>{project.tasksCompleted}/{project.totalTasks} tasks</span>
                  </div>
                  <div className="text-slate-600">
                    <span className="font-medium">{project.budget}</span>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 mt-4 border-t border-slate-200">
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                  View Details
                </button>
                <div className="flex items-center space-x-2">
                  <button className="px-3 py-1 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors text-sm">
                    Edit
                  </button>
                  <button className="px-3 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm">
                    Tasks
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Projects;