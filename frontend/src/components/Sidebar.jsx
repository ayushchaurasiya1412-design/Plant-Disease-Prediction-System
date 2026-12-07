import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Leaf, LayoutDashboard, ScanLine, History, User, LogOut, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard',      path: '/dashboard', icon: LayoutDashboard },
  { label: 'Detect Disease', path: '/detect',    icon: ScanLine        },
  { label: 'History',        path: '/history',   icon: History         },
  { label: 'Profile',        path: '/profile',   icon: User            },
];

const DELAYS = ['delay-50', 'delay-100', 'delay-150', 'delay-200'];

export default function Sidebar({ open, onClose }) {
  const location = useLocation();
  const navigate  = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile overlay */}
      {open && (
        <div
          className="sidebar-overlay"
          style={{ animation: 'fadeIn .2s ease both' }}
          onClick={onClose}
        />
      )}

      {/* Sidebar panel */}
      <aside
        className={`
          fixed top-0 left-0 h-full z-50 w-[220px] bg-white border-r border-gray-100 flex flex-col
          shadow-xl transition-transform duration-300
          md:translate-x-0 md:static md:z-auto md:shadow-none
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <Link to="/" className="flex items-center gap-2.5 group" onClick={onClose}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-green-600 to-emerald-500 flex items-center justify-center shadow-sm shadow-green-500/30 group-hover:scale-110 group-hover:rotate-12 transition-transform duration-300">
              <Leaf className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <div className="leading-tight anim-slide-left">
              <div className="text-sm font-black text-gray-900 tracking-tight">PlantGuard AI</div>
              <div className="text-[10px] font-medium text-gray-400 leading-none">Smart Farming, Healthy Tomorrow.</div>
            </div>
          </Link>
          {/* Mobile close button */}
          <button
            onClick={onClose}
            className="md:hidden p-1.5 rounded-lg text-gray-400 hover:text-gray-700 hover:bg-gray-100 hover:rotate-90 transition-all duration-200"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {isAuthenticated ? (
            NAV_ITEMS.map((item, i) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={onClose}
                  className={`sidebar-link anim-slide-left ${DELAYS[i] || ''} ${isActive ? 'active' : ''}`}
                >
                  <item.icon className={`w-4 h-4 flex-shrink-0 transition-transform duration-200 ${isActive ? 'scale-110' : 'group-hover:scale-110'}`} />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="ml-auto w-1.5 h-1.5 rounded-full bg-white/70 anim-scale-pop" />
                  )}
                </Link>
              );
            })
          ) : (
            <>
              <Link
                to="/"
                onClick={onClose}
                className={`sidebar-link anim-slide-left delay-50 ${location.pathname === '/' ? 'active' : ''}`}
              >
                <LayoutDashboard className="w-4 h-4 flex-shrink-0" />
                <span>Home</span>
              </Link>
              <Link
                to="/detect"
                onClick={onClose}
                className={`sidebar-link anim-slide-left delay-100 ${location.pathname === '/detect' ? 'active' : ''}`}
              >
                <ScanLine className="w-4 h-4 flex-shrink-0" />
                <span>Detect Disease</span>
              </Link>
            </>
          )}
        </nav>

        {/* Bottom user section */}
        <div className="border-t border-gray-100 px-3 py-3 space-y-1">
          {isAuthenticated ? (
            <>
              <div className="flex items-center gap-2.5 px-3 py-2 mb-1 anim-fade-in">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-600 text-white flex items-center justify-center text-xs font-black uppercase flex-shrink-0 anim-scale-pop hover:ring-2 hover:ring-green-400 hover:ring-offset-1 transition-all duration-200 cursor-default shadow-sm shadow-green-400/30">
                  {user?.full_name?.charAt(0) || 'U'}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-gray-800 truncate">{user?.full_name}</div>
                  <div className="text-[10px] text-gray-400 truncate">{user?.email}</div>
                </div>
              </div>
              <button
                onClick={handleLogout}
                className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600 hover:translate-x-1 transition-all duration-200"
              >
                <LogOut className="w-4 h-4 flex-shrink-0" />
                <span>Logout</span>
              </button>
            </>
          ) : (
            <div className="space-y-2 px-1 anim-fade-up">
              <Link
                to="/login"
                onClick={onClose}
                className="block w-full text-center py-2 px-4 border border-green-600 text-green-700 rounded-xl text-sm font-semibold hover:bg-green-50 hover:-translate-y-0.5 transition-all duration-200 shadow-sm"
              >
                Login
              </Link>
              <Link
                to="/register"
                onClick={onClose}
                className="block w-full text-center py-2 px-4 bg-green-600 text-white rounded-xl text-sm font-semibold hover:bg-green-700 hover:-translate-y-0.5 shadow-sm transition-all duration-200"
              >
                Get Started
              </Link>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}
