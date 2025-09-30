import React from 'react';
import { 
  TrendingUp, 
  Users, 
  Lightbulb, 
  Clock, 
  BarChart3, 
  Target,
  Calendar,
  ArrowUpRight
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const stats = [
    { label: 'Active Projects', value: '12', change: '+8%', icon: Target, color: 'blue' },
    { label: 'Ideas Generated', value: '247', change: '+24%', icon: Lightbulb, color: 'yellow' },
    { label: 'Team Members', value: '18', change: '+2', icon: Users, color: 'green' },
    { label: 'Avg. Completion', value: '87%', change: '+5%', icon: TrendingUp, color: 'purple' },
  ];

  const recentProjects = [
    { name: 'Mobile App Redesign', progress: 75, team: 5, dueDate: '2 days', status: 'on-track' },
    { name: 'AI Integration', progress: 45, team: 3, dueDate: '1 week', status: 'at-risk' },
    { name: 'Website Optimization', progress: 90, team: 4, dueDate: 'Tomorrow', status: 'ahead' },
    { name: 'Brand Identity', progress: 25, team: 2, dueDate: '2 weeks', status: 'on-track' },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ahead': return 'text-green-600 bg-green-100';
      case 'on-track': return 'text-blue-600 bg-blue-100';
      case 'at-risk': return 'text-orange-600 bg-orange-100';
      default: return 'text-slate-600 bg-slate-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Welcome back, Alex!</h1>
          <p className="text-slate-600 mt-1">Here's what's happening with your projects today.</p>
        </div>
        <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-200 flex items-center space-x-2">
          <span>New Project</span>
          <ArrowUpRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="bg-white rounded-xl p-6 shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                  <Icon size={24} className={`text-${stat.color}-600`} />
                </div>
                <span className="text-green-600 text-sm font-medium">{stat.change}</span>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</h3>
              <p className="text-slate-600 text-sm">{stat.label}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200">
          <div className="p-6 border-b border-slate-200">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-semibold text-slate-900">Recent Projects</h2>
              <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            {recentProjects.map((project, index) => (
              <div key={index} className="flex items-center justify-between p-4 rounded-lg border border-slate-100 hover:border-slate-200 transition-colors">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="font-medium text-slate-900">{project.name}</h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium capitalize ${getStatusColor(project.status)}`}>
                      {project.status.replace('-', ' ')}
                    </span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm text-slate-600">
                    <div className="flex items-center space-x-1">
                      <Users size={14} />
                      <span>{project.team} members</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Clock size={14} />
                      <span>Due in {project.dueDate}</span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="text-right">
                    <div className="text-sm font-medium text-slate-900">{project.progress}%</div>
                    <div className="w-16 bg-slate-200 rounded-full h-2 mt-1">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${project.progress}%` }}
                      ></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <BarChart3 className="text-blue-600" size={20} />
              <h3 className="font-semibold text-slate-900">Productivity</h3>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">Ideas to Projects</span>
                <span className="font-medium">15%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full w-[15%]"></div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-slate-600">On-time Delivery</span>
                <span className="font-medium">92%</span>
              </div>
              <div className="w-full bg-slate-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-400 to-blue-500 h-2 rounded-full w-[92%]"></div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center space-x-3 mb-4">
              <Calendar className="text-purple-600" size={20} />
              <h3 className="font-semibold text-slate-900">Upcoming</h3>
            </div>
            <div className="space-y-3">
              <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50">
                <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Sprint Review</div>
                  <div className="text-xs text-slate-600">Today, 2:00 PM</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Design Workshop</div>
                  <div className="text-xs text-slate-600">Tomorrow, 10:00 AM</div>
                </div>
              </div>
              <div className="flex items-center space-x-3 p-2 rounded-lg hover:bg-slate-50">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <div className="flex-1">
                  <div className="font-medium text-sm">Client Presentation</div>
                  <div className="text-xs text-slate-600">Friday, 3:00 PM</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;