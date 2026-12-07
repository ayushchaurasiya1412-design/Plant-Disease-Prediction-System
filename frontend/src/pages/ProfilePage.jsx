import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import PageWrapper from '../components/PageWrapper';
import {
  User,
  Mail,
  ShieldCheck,
  LogOut,
  Award,
  Lock,
  CheckCircle2,
  Leaf,
} from 'lucide-react';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [confirmLogout, setConfirmLogout] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const initials = user?.full_name
    ?.split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase() || 'U';

  return (
    <PageWrapper>
      <div className="p-6 space-y-6 max-w-4xl mx-auto">

        {/* Header */}
        <div>
          <h1 className="text-2xl font-black text-gray-900 anim-slide-left">User Profile</h1>
          <p className="text-sm text-gray-500 mt-0.5 anim-fade-in delay-100">Manage your account and preferences</p>
        </div>

        {/* Profile Card */}
        <div className="card p-8 anim-fade-up delay-100">

          {/* Avatar + Name */}
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-6 border-b border-gray-100">
            <div className="relative anim-scale-pop">
              <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-500 to-emerald-600 text-white flex items-center justify-center text-3xl font-black shadow-lg shadow-green-500/20 hover:scale-110 hover:rotate-6 transition-all duration-300 cursor-default">
                {initials}
              </div>
              <div className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center anim-scale-pop delay-200">
                <div className="w-2 h-2 bg-white rounded-full" />
              </div>
            </div>

            <div className="text-center sm:text-left space-y-2 flex-1">
              <h2 className="text-xl font-black text-gray-900 anim-slide-right delay-200">{user?.full_name}</h2>
              <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2 anim-fade-in delay-250">
                <div className="flex items-center gap-1.5 text-sm text-gray-500">
                  <Mail className="w-3.5 h-3.5 text-gray-400" />
                  {user?.email}
                </div>
              </div>
              <div className="flex flex-wrap justify-center sm:justify-start gap-2 mt-2">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-semibold anim-badge-pop delay-300">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Verified Account
                </span>
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-100 text-blue-700 text-xs font-semibold anim-badge-pop delay-350">
                  <Leaf className="w-3.5 h-3.5" />
                  PlantGuard AI User
                </span>
              </div>
            </div>
          </div>

          {/* Account Details Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 py-6 border-b border-gray-100">
            {[
              { label: 'Account ID',     value: `#USR-${String(user?.id || 1).padStart(4, '0')}`, mono: true },
              { label: 'Account Status', isStatus: true },
              { label: 'Full Name',      value: user?.full_name },
              { label: 'Email',          value: user?.email, truncate: true },
            ].map((item, i) => (
              <div
                key={i}
                className="p-4 rounded-xl bg-gray-50 border border-gray-100 anim-flip-in hover-lift"
                style={{ animationDelay: `${200 + i * 80}ms` }}
              >
                <div className="text-[11px] font-bold uppercase tracking-wider text-gray-400 mb-1.5">{item.label}</div>
                {item.isStatus ? (
                  <div className="flex items-center gap-2">
                    <div className="pulse-dot" />
                    <span className="text-sm font-bold text-green-600">Active & Synchronized</span>
                  </div>
                ) : (
                  <div className={`text-sm font-bold text-gray-700 ${item.mono ? 'font-mono' : ''} ${item.truncate ? 'truncate' : ''}`}>
                    {item.value}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Security Info */}
          <div className="py-6 border-b border-gray-100 anim-fade-up delay-400">
            <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
              <Lock className="w-4 h-4 text-green-600" />
              Security & Authentication
            </h3>
            <div className="p-4 rounded-xl bg-green-50 border border-green-100 space-y-3">
              {[
                {
                  title: 'JWT Authentication (HS256)',
                  desc:  'Session secured with JSON Web Token cryptography',
                },
                {
                  title: 'Data Isolation',
                  desc:  'All detection records are isolated to your profile',
                },
                {
                  title: 'bcrypt Password Hashing',
                  desc:  'Your password is stored securely using bcrypt',
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 anim-slide-left"
                  style={{ animationDelay: `${400 + i * 80}ms` }}
                >
                  <CheckCircle2 className="w-5 h-5 text-green-600 flex-shrink-0" />
                  <div>
                    <div className="text-xs font-bold text-green-900">{item.title}</div>
                    <div className="text-xs text-green-700/80">{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Logout */}
          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-xs text-gray-400 anim-fade-in delay-500">
              Logging out will clear your local session. All data remains saved on the server.
            </p>
            {confirmLogout ? (
              <div className="flex items-center gap-3 anim-scale-pop">
                <span className="text-xs font-semibold text-gray-600">Are you sure?</span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-2 rounded-xl bg-red-600 text-white text-xs font-bold hover:bg-red-700 hover:scale-105 transition-all duration-200"
                >
                  Yes, Logout
                </button>
                <button
                  onClick={() => setConfirmLogout(false)}
                  className="btn-secondary text-xs py-2 px-4"
                >
                  Cancel
                </button>
              </div>
            ) : (
              <button
                onClick={() => setConfirmLogout(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 hover:translate-x-1 hover:scale-105 text-xs font-bold uppercase tracking-wider transition-all duration-200"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            )}
          </div>
        </div>

        {/* Stats Summary */}
        <div className="card p-6 anim-fade-up delay-200">
          <h3 className="text-sm font-bold text-gray-900 mb-4 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-500 anim-bounce" />
            Account Summary
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {[
              { label: 'Platform',    value: 'PlantGuard AI', icon: Leaf,        color: 'text-green-600 bg-green-50'  },
              { label: 'Auth Method', value: 'JWT Bearer',    icon: Lock,        color: 'text-blue-600 bg-blue-50'    },
              { label: 'Model',       value: 'CNN 160×160',   icon: ShieldCheck, color: 'text-purple-600 bg-purple-50' },
            ].map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-3 p-3 rounded-xl bg-gray-50 border border-gray-100 hover-lift anim-fade-up"
                style={{ animationDelay: `${200 + i * 80}ms` }}
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${item.color} hover:scale-110 hover:rotate-6 transition-transform duration-200`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{item.label}</div>
                  <div className="text-xs font-bold text-gray-800">{item.value}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}
