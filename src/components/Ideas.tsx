import React, { useState } from 'react';
import { 
  Plus, 
  Search, 
  Filter, 
  Star, 
  MessageCircle, 
  ThumbsUp, 
  Eye,
  Sparkles,
  Tag,
  Calendar
} from 'lucide-react';

const Ideas: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const ideas = [
    {
      id: 1,
      title: 'AI-Powered Customer Support Chat',
      description: 'Implement an intelligent chatbot that can handle 80% of customer queries using natural language processing.',
      category: 'AI/ML',
      author: 'Sarah Kim',
      likes: 23,
      comments: 8,
      views: 156,
      status: 'under-review',
      tags: ['AI', 'Customer Support', 'Automation'],
      createdAt: '2 hours ago'
    },
    {
      id: 2,
      title: 'Mobile-First Dashboard Redesign',
      description: 'Redesign the current dashboard to be mobile-first with better data visualization and user experience.',
      category: 'Design',
      author: 'Mike Chen',
      likes: 45,
      comments: 12,
      views: 289,
      status: 'approved',
      tags: ['Mobile', 'UI/UX', 'Dashboard'],
      createdAt: '1 day ago'
    },
    {
      id: 3,
      title: 'Sustainability Tracking Feature',
      description: 'Add carbon footprint tracking to help users understand the environmental impact of their projects.',
      category: 'Sustainability',
      author: 'Emma Davis',
      likes: 67,
      comments: 15,
      views: 423,
      status: 'in-progress',
      tags: ['Sustainability', 'Analytics', 'Environmental'],
      createdAt: '3 days ago'
    },
  ];

  const categories = ['all', 'AI/ML', 'Design', 'Sustainability', 'Marketing', 'Development'];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'approved': return 'bg-green-100 text-green-800';
      case 'in-progress': return 'bg-blue-100 text-blue-800';
      case 'under-review': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-slate-100 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Ideas & Brainstorming</h1>
          <p className="text-slate-600 mt-1">Capture, organize, and develop innovative ideas collaboratively.</p>
        </div>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200 flex items-center space-x-2">
          <Plus size={18} />
          <span>New Idea</span>
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative flex-1">
            <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search ideas..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center space-x-3">
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-3 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </option>
              ))}
            </select>
            <button className="flex items-center space-x-2 px-4 py-3 border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
              <Filter size={18} className="text-slate-600" />
              <span>Filter</span>
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-6">
        {ideas.map((idea) => (
          <div key={idea.id} className="bg-white rounded-xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-lg font-semibold text-slate-900 hover:text-purple-600 cursor-pointer transition-colors">
                      {idea.title}
                    </h3>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(idea.status)}`}>
                      {idea.status.replace('-', ' ')}
                    </span>
                  </div>
                  <p className="text-slate-600 mb-3">{idea.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-slate-500">
                    <span>by {idea.author}</span>
                    <div className="flex items-center space-x-1">
                      <Calendar size={14} />
                      <span>{idea.createdAt}</span>
                    </div>
                  </div>
                </div>
                <button className="text-slate-400 hover:text-yellow-500 transition-colors">
                  <Star size={20} />
                </button>
              </div>

              <div className="flex flex-wrap gap-2 mb-4">
                {idea.tags.map((tag, index) => (
                  <span key={index} className="inline-flex items-center px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full">
                    <Tag size={12} className="mr-1" />
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                <div className="flex items-center space-x-6">
                  <button className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 transition-colors">
                    <ThumbsUp size={16} />
                    <span className="text-sm">{idea.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-slate-600 hover:text-blue-600 transition-colors">
                    <MessageCircle size={16} />
                    <span className="text-sm">{idea.comments}</span>
                  </button>
                  <div className="flex items-center space-x-2 text-slate-500">
                    <Eye size={16} />
                    <span className="text-sm">{idea.views}</span>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <button className="flex items-center space-x-1 px-3 py-1 text-purple-600 hover:bg-purple-50 rounded-lg transition-colors">
                    <Sparkles size={14} />
                    <span className="text-sm">AI Enhance</span>
                  </button>
                  <button className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors text-sm">
                    Convert to Project
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200 p-6">
        <div className="flex items-center space-x-3 mb-3">
          <Sparkles className="text-purple-600" size={24} />
          <h3 className="text-lg font-semibold text-slate-900">AI-Generated Ideas</h3>
        </div>
        <p className="text-slate-600 mb-4">
          Let our AI assistant suggest new ideas based on your current projects and industry trends.
        </p>
        <button className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200">
          Generate Ideas
        </button>
      </div>
    </div>
  );
};

export default Ideas;