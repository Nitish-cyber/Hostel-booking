import React, { useState } from 'react';
import { Menu, Bell, Search, Sparkles, Building2, User, ChevronDown } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Link, useNavigate } from 'react-router-dom';

export const Topbar = ({ onToggleSidebar, onOpenNotifications }) => {
  const { currentRole, currentUser, setRole, ROLES } = useAuth();
  const { notifications, systemConfig } = useApp();
  const navigate = useNavigate();
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <header className="h-16 bg-white border-b border-slate-200 px-4 lg:px-6 flex items-center justify-between sticky top-[37px] z-20 shadow-xs">
      {/* Left: Mobile Toggle & Context */}
      <div className="flex items-center gap-3">
        <button
          onClick={onToggleSidebar}
          className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 lg:hidden"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="hidden sm:flex items-center gap-2 text-xs">
          <span className="font-semibold text-slate-900">Hostel Allocation Cycle:</span>
          <span className="px-2 py-0.5 rounded-full bg-brand-50 text-brand-700 font-bold border border-brand-200">
            {systemConfig.academicYear} • {systemConfig.cycleStatus}
          </span>
        </div>
      </div>

      {/* Right: Quick Actions, Notification Bell, User Menu */}
      <div className="flex items-center gap-3">
        {/* Quick Nav to Presentation */}
        <Link
          to="/presentation"
          className="hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-amber-50 text-amber-900 border border-amber-300 hover:bg-amber-100 transition-colors"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-600" />
          <span>Walkthrough Mode</span>
        </Link>

        {/* Notifications Icon */}
        <button
          onClick={onOpenNotifications}
          className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 transition-colors"
          title="Open Notifications"
        >
          <Bell className="w-5 h-5" />
          {unreadCount > 0 && (
            <span className="absolute top-1 right-1 h-4 w-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center animate-pulse-subtle">
              {unreadCount}
            </span>
          )}
        </button>

        {/* User Persona Profile Pill / Dropdown */}
        <div className="relative">
          <button
            onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
            className="flex items-center gap-2.5 pl-2 pr-3 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-xs">
              {currentUser.avatar}
            </div>
            <div className="text-left hidden sm:block">
              <p className="text-xs font-bold text-slate-900 leading-tight">{currentUser.name}</p>
              <p className="text-[10px] text-slate-500 leading-tight">{currentUser.role}</p>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
          </button>

          {/* Role selection dropdown */}
          {roleDropdownOpen && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setRoleDropdownOpen(false)}
              />
              <div className="absolute right-0 mt-2 w-64 rounded-xl bg-white border border-slate-200 shadow-modal py-2 z-30 text-xs">
                <div className="px-3 py-2 border-b border-slate-100">
                  <p className="font-bold text-slate-900">{currentUser.name}</p>
                  <p className="text-[11px] text-slate-500">{currentUser.subtitle}</p>
                </div>

                <p className="px-3 pt-2 pb-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Switch Persona
                </p>
                {Object.keys(ROLES).map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      setRole(r);
                      setRoleDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 hover:bg-slate-50 flex items-center justify-between ${
                      currentRole === r ? 'font-bold text-brand-600 bg-brand-50/50' : 'text-slate-700'
                    }`}
                  >
                    <span>{r}</span>
                    {currentRole === r && <span className="text-xs">✓</span>}
                  </button>
                ))}

                <div className="border-t border-slate-100 mt-1 pt-1">
                  <button
                    onClick={() => {
                      setRoleDropdownOpen(false);
                      navigate('/login');
                    }}
                    className="w-full text-left px-3 py-1.5 text-rose-600 hover:bg-rose-50 font-medium"
                  >
                    Demo Role Login Screen
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  );
};
