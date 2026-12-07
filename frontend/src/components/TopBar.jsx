import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Menu, Leaf } from 'lucide-react';

export default function TopBar({ onMenuClick, title }) {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-gray-100 h-14 flex items-center px-4 sm:px-6 gap-3 anim-fade-in">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuClick}
        className="md:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 hover:scale-110 hover:rotate-180 transition-all duration-300"
      >
        <Menu className="w-5 h-5" />
      </button>

      {/* Mobile logo (shown when sidebar is hidden) */}
      <Link to="/" className="flex items-center gap-2 md:hidden group">
        <div className="w-7 h-7 rounded-lg bg-green-600 flex items-center justify-center group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
          <Leaf className="w-4 h-4 text-white" />
        </div>
        <span className="font-black text-sm text-gray-900 anim-fade-in">PlantGuard AI</span>
      </Link>

      {/* Page title on desktop */}
      {title && (
        <div className="hidden md:block text-sm font-semibold text-gray-500 anim-slide-left">
          {title}
        </div>
      )}

      <div className="flex-1" />

      {/* Right: user greeting + actions */}
      <div className="flex items-center gap-3">
        {isAuthenticated ? (
          <>
            {/* Greeting */}
            <div className="hidden sm:flex items-center gap-2 text-sm text-gray-700 font-medium anim-slide-right">
              <span className="text-gray-400">Hello,</span>
              <span className="font-semibold text-gray-800">{user?.full_name?.split(' ')[0]}</span>
            </div>
            {/* Avatar */}
            <Link
              to="/profile"
              className="w-8 h-8 rounded-full bg-green-100 text-green-700 flex items-center justify-center text-xs font-black uppercase hover:ring-2 hover:ring-green-400 hover:scale-110 hover:ring-offset-1 transition-all duration-200 anim-scale-pop"
              title="Profile"
            >
              {user?.full_name?.charAt(0) || 'U'}
            </Link>
          </>
        ) : (
          <div className="flex items-center gap-2 anim-fade-in">
            <Link
              to="/login"
              className="text-sm font-semibold text-gray-600 hover:text-green-700 hover:-translate-y-0.5 transition-all duration-200 px-3 py-1.5"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="btn-primary text-xs py-2 px-4 anim-scale-pop delay-100"
            >
              Get Started
            </Link>
          </div>
        )}
      </div>
    </header>
  );
}
