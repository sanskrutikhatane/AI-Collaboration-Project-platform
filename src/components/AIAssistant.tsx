import React, { useState } from 'react';
import { 
  Send, 
  Sparkles, 
  Brain, 
  Lightbulb, 
  Target, 
  TrendingUp,
  MessageCircle,
  Mic,
  Paperclip
} from 'lucide-react';

const AIAssistant: React.FC = () => {
  const [message, setMessage] = useState('');
  const [isRecording, setIsRecording] = useState(false);

  const suggestions = [
    { icon: Lightbulb, text: 'Generate project ideas for mobile app development', category: 'Ideas' },
    { icon: Target, text: 'Create a project timeline for website redesign', category: 'Planning' },
    { icon: TrendingUp, text: 'Analyze team productivity metrics', category: 'Analytics' },
    { icon: Brain, text: 'Suggest improvements for current workflow', category: 'Optimization' },
  ];

  const recentConversations = [
    {
      title: 'Project Risk Assessment',
      preview: 'Based on your current timeline and team capacity...',
      time: '2 hours ago',
      type: 'analysis'
    },
    {
      title: 'Brainstorming Session: E-commerce Features',
      preview: 'Here are 10 innovative features for your e-commerce platform...',
      time: '1 day ago',
      type: 'ideation'
    },
    {
      title: 'Resource Optimization',
      preview: 'I\'ve identified several ways to optimize your team allocation...',
      time: '3 days ago',
      type: 'optimization'
    }
  ];

  const handleSendMessage = () => {
    if (message.trim()) {
      // Handle message sending logic here
      setMessage('');
    }
  };

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="text-center">
        <div className="flex items-center justify-center space-x-3 mb-4">
          <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-purple-600 to-pink-600 rounded-full">
            <Sparkles size={24} className="text-white" />
          </div>
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            AI Assistant
          </h1>
        </div>
        <p className="text-slate-600">Your intelligent companion for project management and creative ideation.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900 mb-2">Start a Conversation</h3>
              <p className="text-slate-600 text-sm">Ask me anything about your projects, get ideas, or request analysis.</p>
            </div>
            
            <div className="p-6">
              <div className="mb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {suggestions.map((suggestion, index) => {
                    const Icon = suggestion.icon;
                    return (
                      <button
                        key={index}
                        onClick={() => setMessage(suggestion.text)}
                        className="flex items-start space-x-3 p-4 text-left bg-slate-50 hover:bg-slate-100 rounded-lg transition-colors"
                      >
                        <Icon size={20} className="text-purple-600 mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-slate-900">{suggestion.text}</div>
                          <div className="text-xs text-slate-500 mt-1">{suggestion.category}</div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <div className="flex-1 relative">
                  <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask me anything about your projects..."
                    rows={3}
                    className="w-full p-4 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                  />
                  <div className="absolute bottom-3 right-3 flex items-center space-x-2">
                    <button className="text-slate-400 hover:text-slate-600 transition-colors">
                      <Paperclip size={16} />
                    </button>
                    <button 
                      onClick={() => setIsRecording(!isRecording)}
                      className={`transition-colors ${
                        isRecording ? 'text-red-500' : 'text-slate-400 hover:text-slate-600'
                      }`}
                    >
                      <Mic size={16} />
                    </button>
                  </div>
                </div>
                <button
                  onClick={handleSendMessage}
                  disabled={!message.trim()}
                  className="bg-gradient-to-r from-purple-600 to-pink-600 text-white p-3 rounded-lg hover:shadow-lg hover:shadow-purple-500/25 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={18} />
                </button>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <h3 className="text-lg font-semibold text-slate-900">AI Capabilities</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="flex items-start space-x-3 p-4 bg-blue-50 rounded-lg">
                  <Brain className="text-blue-600 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Smart Analysis</h4>
                    <p className="text-sm text-slate-600">Analyze project data and provide insights</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-green-50 rounded-lg">
                  <Lightbulb className="text-green-600 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Idea Generation</h4>
                    <p className="text-sm text-slate-600">Create innovative solutions and concepts</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-purple-50 rounded-lg">
                  <Target className="text-purple-600 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Goal Planning</h4>
                    <p className="text-sm text-slate-600">Set objectives and create actionable plans</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3 p-4 bg-orange-50 rounded-lg">
                  <TrendingUp className="text-orange-600 mt-1" size={20} />
                  <div>
                    <h4 className="font-medium text-slate-900 mb-1">Performance Optimization</h4>
                    <p className="text-sm text-slate-600">Improve workflows and efficiency</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm border border-slate-200">
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-center space-x-2">
                <MessageCircle className="text-slate-600" size={18} />
                <h3 className="font-semibold text-slate-900">Recent Conversations</h3>
              </div>
            </div>
            <div className="p-6 space-y-3">
              {recentConversations.map((conversation, index) => (
                <div key={index} className="p-3 rounded-lg border border-slate-100 hover:border-slate-200 hover:bg-slate-50 cursor-pointer transition-all">
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-slate-900 text-sm">{conversation.title}</h4>
                    <span className="text-xs text-slate-500">{conversation.time}</span>
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2">{conversation.preview}</p>
                  <div className="mt-2">
                    <span className="inline-block px-2 py-1 bg-slate-100 text-slate-700 text-xs rounded-full capitalize">
                      {conversation.type}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl border border-purple-200 p-6">
            <div className="flex items-center space-x-2 mb-3">
              <Sparkles className="text-purple-600" size={20} />
              <h3 className="font-semibold text-slate-900">AI Tips</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2"></div>
                <p className="text-slate-700">Be specific in your questions for better results</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2"></div>
                <p className="text-slate-700">Include context about your project goals</p>
              </div>
              <div className="flex items-start space-x-2">
                <div className="w-1.5 h-1.5 bg-purple-600 rounded-full mt-2"></div>
                <p className="text-slate-700">Ask follow-up questions to dive deeper</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIAssistant;