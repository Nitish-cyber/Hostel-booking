import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import {
  LayoutDashboard,
  Users,
  Building2,
  ShieldCheck,
  HeartHandshake,
  GitBranch,
  Clock,
  BarChart3,
  Bell,
  FileSpreadsheet,
  Sliders,
  Sparkles,
  Home,
  FileText,
  FileCheck,
  CheckCircle2,
  User,
  LogOut,
  AlertTriangle,
  FolderTree
} from 'lucide-react';

export const Sidebar = ({ isOpen, onClose }) => {
  const { currentRole, currentUser } = useAuth();
  const { notifications, allocations } = useApp();
  const location = useLocation();

  const unreadCount = notifications.filter(n => !n.isRead).length;
  const reviewRequiredCount = allocations.filter(a => a.status === 'Review Required' || a.status === 'Suggested').length;

  const navSections = [
    {
      heading: 'Student Portal',
      roles: ['Student', 'Warden', 'Chief Warden', 'Hostel Administrator', 'Dean / Student Welfare', 'System Administrator'],
      items: [
        { name: 'Student Dashboard', path: '/student', icon: User, studentOnly: true },
        { name: 'Hostel Application', path: '/student/application', icon: FileText },
        { name: 'Application Status', path: '/student/application/status', icon: Clock },
        { name: 'Allocation Result & Room', path: '/student/allocation', icon: CheckCircle2 },
      ]
    },
    {
      heading: 'Administration & Governance',
      roles: ['Warden', 'Chief Warden', 'Hostel Administrator', 'Dean / Student Welfare', 'System Administrator', 'Student'],
      items: [
        { name: 'Institutional Dashboard', path: '/dashboard', icon: LayoutDashboard },
        { name: 'Applications Registry', path: '/applications', icon: Users },
        { name: 'Hostel Inventory', path: '/hostels', icon: Building2 },
        { name: 'Room & Bed Visualizer', path: '/rooms', icon: FolderTree },
        { name: 'Eligibility Engine', path: '/eligibility', icon: ShieldCheck },
      ]
    },
    {
      heading: 'Matching & Allocation Engine',
      roles: ['Warden', 'Chief Warden', 'Hostel Administrator', 'Dean / Student Welfare', 'System Administrator'],
      items: [
        { name: 'Roommate Matching', path: '/roommates', icon: HeartHandshake },
        { name: 'Allocation Cycle', path: '/allocation/cycle', icon: GitBranch },
        { name: 'Draft Allocation & Solver', path: '/allocation/draft', icon: Sliders },
        { 
          name: 'Warden Review & Overrides', 
          path: '/allocation/review', 
          icon: AlertTriangle,
          badge: reviewRequiredCount > 0 ? reviewRequiredCount : null,
          badgeType: 'amber'
        },
        { name: 'Conflict Inspector', path: '/allocation/conflicts', icon: AlertTriangle },
        { name: 'Publication Center', path: '/allocation/published', icon: CheckCircle2 },
        { name: 'Waiting List Management', path: '/waiting-list', icon: Clock },
      ]
    },
    {
      heading: 'Intelligence & Audit',
      roles: ['Warden', 'Chief Warden', 'Hostel Administrator', 'Dean / Student Welfare', 'System Administrator'],
      items: [
        { name: 'Institutional Reports', path: '/reports', icon: BarChart3 },
        { 
          name: 'Notification Center', 
          path: '/notifications', 
          icon: Bell,
          badge: unreadCount > 0 ? unreadCount : null,
          badgeType: 'blue'
        },
        { name: 'Audit Trail & History', path: '/audit', icon: FileSpreadsheet },
        { name: 'System Policy Config', path: '/configuration', icon: Sliders },
      ]
    }
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden backdrop-blur-xs"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed top-0 bottom-0 left-0 z-30 w-72 bg-navy-950 text-slate-300 flex flex-col border-r border-navy-800 transition-transform duration-200 ease-in-out lg:translate-x-0 ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Institutional Branding Header */}
        <div className="p-5 border-b border-navy-800 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md font-bold text-lg">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold text-sm text-white tracking-tight leading-tight">
              Smart Hostel System
            </h2>
            <p className="text-[11px] text-slate-400 font-medium">
              University Allocation Portal
            </p>
          </div>
        </div>

        {/* User Persona Profile Bar */}
        <div className="p-4 bg-navy-900 border-b border-navy-800 flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-brand-700 text-white font-bold flex items-center justify-center text-xs flex-shrink-0">
            {currentUser.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">{currentUser.name}</p>
            <p className="text-[11px] text-brand-400 font-medium truncate">{currentUser.role}</p>
          </div>
        </div>

        {/* Presentation Walkthrough Banner */}
        <div className="p-3">
          <NavLink
            to="/presentation"
            onClick={onClose}
            className={({ isActive }) =>
              `flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                  : 'bg-navy-900 text-amber-300 hover:bg-navy-800 border border-amber-500/30'
              }`
            }
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <div className="flex-1">
              <span className="block font-bold">Presentation Mode</span>
              <span className="block text-[10px] text-slate-300 font-normal">11-Step Executive Walkthrough</span>
            </div>
          </NavLink>
        </div>

        {/* Nav Links */}
        <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-5">
          {navSections.map((section, sIdx) => {
            // If logged in as student, only highlight relevant sections or show entire demo suite
            return (
              <div key={sIdx} className="space-y-1">
                <p className="px-3 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  {section.heading}
                </p>

                {section.items.map((item, iIdx) => {
                  const Icon = item.icon;
                  const isActive = location.pathname === item.path;

                  return (
                    <NavLink
                      key={iIdx}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          isActive
                            ? 'bg-brand-600 text-white font-semibold shadow-sm'
                            : 'text-slate-300 hover:bg-navy-900 hover:text-white'
                        }`
                      }
                    >
                      <div className="flex items-center gap-2.5">
                        <Icon className="w-4 h-4 flex-shrink-0" />
                        <span>{item.name}</span>
                      </div>

                      {item.badge && (
                        <span
                          className={`px-1.5 py-0.5 rounded-full text-[10px] font-bold ${
                            item.badgeType === 'amber'
                              ? 'bg-amber-500 text-slate-950'
                              : 'bg-brand-500 text-white'
                          }`}
                        >
                          {item.badge}
                        </span>
                      )}
                    </NavLink>
                  );
                })}
              </div>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="p-3 border-t border-navy-800 bg-navy-900/50 flex items-center justify-between text-xs text-slate-400">
          <NavLink to="/landing" className="hover:text-white flex items-center gap-1.5 text-[11px]">
            <Home className="w-3.5 h-3.5" />
            <span>Public Home</span>
          </NavLink>
          <NavLink to="/login" className="hover:text-rose-400 flex items-center gap-1.5 text-[11px]">
            <LogOut className="w-3.5 h-3.5" />
            <span>Role Login</span>
          </NavLink>
        </div>
      </aside>
    </>
  );
};
