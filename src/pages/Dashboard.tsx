import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { 
  Users, 
  BookOpen, 
  Calendar, 
  TrendingUp, 
  Clock, 
  Bell,
  FileText,
  Award,
  DollarSign
} from 'lucide-react';

const Dashboard: React.FC = () => {
  const { currentUser } = useAuth();

  const getWelcomeMessage = () => {
    const hour = new Date().getHours();
    let greeting = 'Good morning';
    if (hour >= 12 && hour < 18) greeting = 'Good afternoon';
    else if (hour >= 18) greeting = 'Good evening';
    
    return `${greeting}, ${currentUser?.firstName}!`;
  };

  const getStatsCards = () => {
    switch (currentUser?.role) {
      case 'admin':
        return [
          { title: 'Total Students', value: '1,234', change: '+12', icon: Users, color: 'blue' },
          { title: 'Total Teachers', value: '87', change: '+3', icon: Users, color: 'green' },
          { title: 'Active Courses', value: '45', change: '+2', icon: BookOpen, color: 'purple' },
          { title: 'Revenue', value: '$125K', change: '+8%', icon: DollarSign, color: 'yellow' },
        ];
      case 'teacher':
        return [
          { title: 'My Students', value: '156', change: '+5', icon: Users, color: 'blue' },
          { title: 'My Courses', value: '6', change: '+1', icon: BookOpen, color: 'green' },
          { title: 'Assignments', value: '23', change: '+4', icon: FileText, color: 'purple' },
          { title: 'Avg. Grade', value: '85%', change: '+2%', icon: Award, color: 'yellow' },
        ];
      case 'student':
        return [
          { title: 'My Courses', value: '8', change: '0', icon: BookOpen, color: 'blue' },
          { title: 'Assignments', value: '12', change: '+3', icon: FileText, color: 'green' },
          { title: 'Average Grade', value: '87%', change: '+5%', icon: Award, color: 'purple' },
          { title: 'Attendance', value: '94%', change: '+1%', icon: Clock, color: 'yellow' },
        ];
      case 'parent':
        return [
          { title: 'Children', value: '2', change: '0', icon: Users, color: 'blue' },
          { title: 'Total Courses', value: '16', change: '0', icon: BookOpen, color: 'green' },
          { title: 'Avg. Performance', value: '89%', change: '+3%', icon: Award, color: 'purple' },
          { title: 'Attendance', value: '96%', change: '+1%', icon: Clock, color: 'yellow' },
        ];
      default:
        return [];
    }
  };

  const statsCards = getStatsCards();

  const upcomingEvents = [
    { title: 'Parent-Teacher Meeting', date: 'Jan 25, 2024', time: '2:00 PM' },
    { title: 'Science Fair', date: 'Feb 15, 2024', time: '9:00 AM' },
    { title: 'Sports Day', date: 'Mar 10, 2024', time: '8:00 AM' },
  ];

  const recentAnnouncements = [
    { title: 'Winter Break Schedule', date: '2 days ago', priority: 'high' },
    { title: 'New Library Books Available', date: '5 days ago', priority: 'medium' },
    { title: 'Exam Schedule Released', date: '1 week ago', priority: 'high' },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">{getWelcomeMessage()}</h1>
        <p className="text-blue-100 text-lg">Welcome back to Robin's Academy Dashboard</p>
        <div className="mt-6 flex items-center text-blue-100">
          <Calendar className="h-5 w-5 mr-2" />
          <span>{new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
          })}</span>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statsCards.map((card, index) => {
          const Icon = card.icon;
          const colorClasses = {
            blue: 'from-blue-500 to-blue-600',
            green: 'from-green-500 to-green-600',
            purple: 'from-purple-500 to-purple-600',
            yellow: 'from-yellow-500 to-yellow-600',
          };

          return (
            <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">{card.title}</p>
                  <p className="text-2xl font-bold text-gray-900 mt-1">{card.value}</p>
                  {card.change !== '0' && (
                    <p className={`text-sm mt-1 ${card.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
                      <TrendingUp className="inline h-4 w-4 mr-1" />
                      {card.change}
                    </p>
                  )}
                </div>
                <div className={`w-12 h-12 rounded-lg bg-gradient-to-r ${colorClasses[card.color as keyof typeof colorClasses]} flex items-center justify-center`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Upcoming Events */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Upcoming Events</h2>
            <Calendar className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {upcomingEvents.map((event, index) => (
              <div key={index} className="flex items-center p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center mr-4">
                  <Calendar className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{event.title}</h3>
                  <p className="text-sm text-gray-500">{event.date} at {event.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Announcements */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Recent Announcements</h2>
            <Bell className="h-5 w-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {recentAnnouncements.map((announcement, index) => (
              <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                <div className={`w-2 h-2 rounded-full mt-2 mr-3 ${
                  announcement.priority === 'high' ? 'bg-red-500' : 'bg-yellow-500'
                }`} />
                <div className="flex-1">
                  <h3 className="font-medium text-gray-900">{announcement.title}</h3>
                  <p className="text-sm text-gray-500">{announcement.date}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-6">Quick Actions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {currentUser?.role === 'admin' && (
            <>
              <button className="p-4 bg-gradient-to-r from-blue-50 to-blue-100 rounded-lg hover:from-blue-100 hover:to-blue-200 transition-all">
                <Users className="h-6 w-6 text-blue-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-blue-700">Manage Users</span>
              </button>
              <button className="p-4 bg-gradient-to-r from-green-50 to-green-100 rounded-lg hover:from-green-100 hover:to-green-200 transition-all">
                <BookOpen className="h-6 w-6 text-green-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-green-700">Add Course</span>
              </button>
            </>
          )}
          {currentUser?.role === 'teacher' && (
            <>
              <button className="p-4 bg-gradient-to-r from-purple-50 to-purple-100 rounded-lg hover:from-purple-100 hover:to-purple-200 transition-all">
                <FileText className="h-6 w-6 text-purple-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-purple-700">Create Assignment</span>
              </button>
              <button className="p-4 bg-gradient-to-r from-yellow-50 to-yellow-100 rounded-lg hover:from-yellow-100 hover:to-yellow-200 transition-all">
                <Users className="h-6 w-6 text-yellow-600 mx-auto mb-2" />
                <span className="text-sm font-medium text-yellow-700">Take Attendance</span>
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;