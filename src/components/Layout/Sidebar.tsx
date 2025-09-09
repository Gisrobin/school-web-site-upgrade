import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import {
  Home,
  BookOpen,
  Users,
  Calendar,
  MessageSquare,
  FileText,
  BarChart3,
  Settings,
  GraduationCap,
  ClipboardList,
  DollarSign,
  Bell
} from 'lucide-react';

interface SidebarProps {
  sidebarOpen: boolean;
  setSidebarOpen: (open: boolean) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ sidebarOpen, setSidebarOpen }) => {
  const { currentUser } = useAuth();
  const location = useLocation();

  const getNavItems = () => {
    const commonItems = [
      { name: 'Dashboard', href: '/dashboard', icon: Home },
      { name: 'Calendar', href: '/calendar', icon: Calendar },
      { name: 'Messages', href: '/messages', icon: MessageSquare },
      { name: 'Announcements', href: '/announcements', icon: Bell },
    ];

    switch (currentUser?.role) {
      case 'admin':
        return [
          ...commonItems,
          { name: 'Users', href: '/users', icon: Users },
          { name: 'Courses', href: '/courses', icon: BookOpen },
          { name: 'Reports', href: '/reports', icon: BarChart3 },
          { name: 'Fees', href: '/fees', icon: DollarSign },
          { name: 'Settings', href: '/settings', icon: Settings },
        ];
      case 'teacher':
        return [
          ...commonItems,
          { name: 'My Courses', href: '/courses', icon: BookOpen },
          { name: 'Assignments', href: '/assignments', icon: ClipboardList },
          { name: 'Grades', href: '/grades', icon: FileText },
          { name: 'Attendance', href: '/attendance', icon: Users },
        ];
      case 'student':
        return [
          ...commonItems,
          { name: 'My Courses', href: '/courses', icon: BookOpen },
          { name: 'Assignments', href: '/assignments', icon: ClipboardList },
          { name: 'My Grades', href: '/grades', icon: FileText },
          { name: 'Attendance', href: '/attendance', icon: BarChart3 },
          { name: 'Fees', href: '/fees', icon: DollarSign },
        ];
      case 'parent':
        return [
          ...commonItems,
          { name: 'Children', href: '/children', icon: Users },
          { name: 'Academic Progress', href: '/progress', icon: BarChart3 },
          { name: 'Fees', href: '/fees', icon: DollarSign },
          { name: 'Teacher Communication', href: '/teacher-communication', icon: MessageSquare },
        ];
      default:
        return commonItems;
    }
  };

  const navigation = getNavItems();

  return (
    <>
      {/* Mobile backdrop */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 flex z-40"
          onClick={() => setSidebarOpen(false)}
        >
          <div className="fixed inset-0 bg-gray-600 bg-opacity-75" />
        </div>
      )}

      {/* Sidebar */}
      <div className={`
        ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-50 w-64 bg-white shadow-lg transform transition-transform duration-200 ease-in-out lg:transform-none
      `}>
        <div className="flex flex-col h-full">
          {/* Logo area - only show on mobile when sidebar is open */}
          <div className="lg:hidden flex items-center justify-center h-16 bg-gradient-to-r from-blue-600 to-purple-600">
            <GraduationCap className="h-8 w-8 text-white" />
            <span className="ml-2 text-xl font-bold text-white">Robin's Academy</span>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-all duration-200
                    ${isActive
                      ? 'bg-gradient-to-r from-blue-50 to-purple-50 text-blue-700 border-r-2 border-blue-500'
                      : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                    }
                  `}
                  onClick={() => setSidebarOpen(false)}
                >
                  <Icon className={`
                    mr-3 h-5 w-5 transition-colors
                    ${isActive ? 'text-blue-600' : 'text-gray-500 group-hover:text-gray-700'}
                  `} />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User info */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-medium text-white">
                  {currentUser?.firstName?.[0]}{currentUser?.lastName?.[0]}
                </span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-gray-900">
                  {currentUser?.firstName} {currentUser?.lastName}
                </p>
                <p className="text-xs text-gray-500 capitalize">{currentUser?.role}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Sidebar;