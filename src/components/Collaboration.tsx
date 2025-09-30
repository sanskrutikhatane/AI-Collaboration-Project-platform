import React, { useState } from 'react';
import { 
  Users, 
  MessageCircle, 
  Video, 
  Calendar, 
  Share2, 
  Bell,
  Settings,
  Plus,
  Search,
  Filter,
  MoreHorizontal,
  Clock,
  CheckCircle
} from 'lucide-react';

const Collaboration: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'team' | 'meetings' | 'chat' | 'activity'>('team');

  const teamMembers = [
    {
      id: 1,
      name: 'Sarah Kim',
      role: 'Project Manager',
      avatar: 'SK',
      status: 'online',
      projects: 3,
      tasks: 12,
      lastActive: 'now'
    },
    {
      id: 2,
      name: 'Mike Chen',
      role: 'UI/UX Designer',
      avatar: 'MC',
      status: 'busy',
      projects: 2,
      tasks: 8,
      lastActive: '5m ago'
    },
    {
      id: 3,
      name: 'Emma Davis',
      role: 'Developer',
      avatar: 'ED',
      status: 'away',
      projects: 4,
      tasks: 15,
      lastActive: '1h ago'
    },
    {
      id: 4,
      name: 'Alex Johnson',
      role: 'Marketing Lead',
      avatar: 'AJ',
      status: 'offline',
      projects: 1,
      tasks: 6,
      lastActive: '2h ago'
    }
  ];

  const upcomingMeetings = [
    {
      id: 1,
      title: 'Sprint Planning',
      time: '2:00 PM - 3:00 PM',
      date: 'Today',
      attendees: ['Sarah Kim', 'Mike Chen', 'Emma Davis'],
      type: 'recurring'
    },
    {
      id: 2,
      title: 'Design Review',
      time: '10:00 AM - 11:00 AM',
      date: 'Tomorrow',
      attendees: ['Mike Chen', 'Sarah Kim'],
      type: 'one-time'
    },
    {
      id: 3,
      title: 'Client Presentation',
      time: '3:00 PM - 4:00 PM',
      date: 'Friday',
      attendees: ['Sarah Kim', 'Alex Johnson', 'Emma Davis'],
      type: 'important'
    }
  ];

  const recentActivity = [
    {
      id: 1,
      user: 'Mike Chen',
      action: 'completed task',
      target: 'Mobile wireframes',
      time: '5 minutes ago',
      type: 'task'
    },
    {
      id: 2,
      user: 'Emma Davis',
      action: 'commented on',
      target: 'API Integration',
      time: '1 hour ago',
      type: 'comment'
    },
    {
      id: 3,
      user: 'Sarah Kim',
      action: 'created project',
      target: 'Website Redesign',
      time: '2 hours ago',
      type: 'project'
    },
    {
      id: 4,
      user: 'Alex Johnson',
      action: 'shared file',
      target: 'Brand Guidelines.pdf',
      time: '3 hours ago',
      type: 'file'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'busy': return 'bg-red-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-slate-400';
      default: return 'bg-slate-400';
    }
  };

  const getMeetingTypeColor = (type: string) => {
    switch (type) {
      case 'important': return 'border-l-red-500 bg-red-50';
      case 'recurring': return 'border-l-blue-500 bg-blue-50';
      default: return 'border-l-slate-300 bg-slate-50';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Team Collaboration</h1>
          <p className="text-slate-600 mt-1">Connect, communicate, and coordinate with your team effectively.</p>
        </div>
        <div className="flex items-center space-x-3">
          <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
            <Video size={18} />
            <span>Start Meeting</span>
          </button>
          <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center space-x-2">
            <Plus size={18} />
            <span>Invite Member</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200">
        <div className="border-b border-slate-200">
          <nav className="flex space-x-8 px-6">
            {[
              { id: 'team', label: 'Team Members', icon: Users },
              { id: 'meetings', label: 'Meetings', icon: Video },
              { id: 'chat', label: 'Chat', icon: MessageCircle },
              { id: 'activity', label: 'Activity', icon: Clock }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center space-x-2 py-4 border-b-2 transition-colors ${
                    activeTab === tab.id
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Icon size={18} />
                  <span className="font-medium">{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-6">
          {activeTab === 'team' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
                    <input
                      type="text"
                      placeholder="Search team members..."
                      className="pl-10 pr-4 py-2 w-64 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <button className="flex items-center space-x-2 px-4 py-2 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
                    <Filter size={18} className="text-slate-600" />
                    <span>Filter</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {teamMembers.map((member) => (
                  <div key={member.id} className="bg-slate-50 rounded-lg p-6 hover:bg-slate-100 transition-colors">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white font-semibold">
                            {member.avatar}
                          </div>
                          <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white ${getStatusColor(member.status)}`}></div>
                        </div>
                        <div>
                          <h3 className="font-semibold text-slate-900">{member.name}</h3>
                          <p className="text-slate-600 text-sm">{member.role}</p>
                        </div>
                      </div>
                      <button className="text-slate-400 hover:text-slate-600">
                        <MoreHorizontal size={20} />
                      </button>
                    </div>
                    
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 text-sm">Active Projects</span>
                        <span className="font-medium text-slate-900">{member.projects}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 text-sm">Open Tasks</span>
                        <span className="font-medium text-slate-900">{member.tasks}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-slate-600 text-sm">Last Active</span>
                        <span className="font-medium text-slate-900 capitalize">{member.lastActive}</span>
                      </div>
                    </div>

                    <div className="flex items-center space-x-2 mt-4 pt-4 border-t border-slate-200">
                      <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                        Message
                      </button>
                      <button className="p-2 border border-slate-300 rounded-lg hover:bg-white transition-colors">
                        <Video size={16} className="text-slate-600" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'meetings' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Upcoming Meetings</h3>
                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center space-x-2">
                  <Plus size={16} />
                  <span>Schedule Meeting</span>
                </button>
              </div>

              <div className="space-y-4">
                {upcomingMeetings.map((meeting) => (
                  <div key={meeting.id} className={`border-l-4 rounded-lg p-4 ${getMeetingTypeColor(meeting.type)}`}>
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h4 className="font-semibold text-slate-900">{meeting.title}</h4>
                          {meeting.type === 'recurring' && (
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">Recurring</span>
                          )}
                          {meeting.type === 'important' && (
                            <span className="px-2 py-1 bg-red-100 text-red-800 text-xs rounded-full">Important</span>
                          )}
                        </div>
                        <div className="flex items-center space-x-4 text-sm text-slate-600 mb-3">
                          <div className="flex items-center space-x-1">
                            <Calendar size={14} />
                            <span>{meeting.date}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock size={14} />
                            <span>{meeting.time}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          <Users size={14} className="text-slate-500" />
                          <span className="text-sm text-slate-600">
                            {meeting.attendees.join(', ')}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <button className="p-2 text-slate-600 hover:bg-white rounded-lg transition-colors">
                          <Share2 size={16} />
                        </button>
                        <button className="bg-blue-600 text-white px-3 py-1 rounded-lg hover:bg-blue-700 transition-colors text-sm">
                          Join
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'activity' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
                <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">View All</button>
              </div>

              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-slate-50 transition-colors">
                    <div className="w-8 h-8 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-sm font-semibold">
                      {activity.user.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div className="flex-1">
                      <p className="text-slate-900">
                        <span className="font-medium">{activity.user}</span>
                        <span className="text-slate-600"> {activity.action} </span>
                        <span className="font-medium">{activity.target}</span>
                      </p>
                      <p className="text-slate-500 text-sm mt-1">{activity.time}</p>
                    </div>
                    <div className="flex items-center space-x-2">
                      {activity.type === 'task' && <CheckCircle size={16} className="text-green-600" />}
                      {activity.type === 'comment' && <MessageCircle size={16} className="text-blue-600" />}
                      {activity.type === 'project' && <Users size={16} className="text-purple-600" />}
                      {activity.type === 'file' && <Share2 size={16} className="text-orange-600" />}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'chat' && (
            <div className="text-center py-12">
              <MessageCircle size={48} className="text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Team Chat Coming Soon</h3>
              <p className="text-slate-600">Real-time messaging and collaboration features are in development.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Collaboration;