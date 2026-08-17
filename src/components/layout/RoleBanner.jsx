import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { RefreshCw, UserCheck, Shield, Sparkles, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

export const RoleBanner = () => {
  const { currentRole, currentUser, setRole, ROLES } = useAuth();
  const { resetAllData } = useApp();

  return (
    <div className="bg-navy-900 text-white border-b border-navy-800 px-4 py-2 text-xs flex flex-col md:flex-row items-center justify-between gap-2.5 z-40 sticky top-0">
      {/* Left indicator */}
      <div className="flex items-center gap-2.5 flex-wrap">
        <span className="flex h-2 w-2 relative">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
        </span>
        <span className="font-semibold text-slate-200 tracking-wide">
          PROTOTYPE ENVIRONMENT
        </span>
        <span className="hidden sm:inline text-slate-400">|</span>
        <span className="text-slate-300 hidden sm:inline">Simulated Institutional Data (P03 Hostel)</span>
      </div>

      {/* Role Switcher Pills */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-slate-400 mr-1 text-[11px] font-medium hidden lg:inline">Switch Persona:</span>
        {Object.keys(ROLES).map((roleKey) => {
          const isSelected = currentRole === roleKey;
          return (
            <button
              key={roleKey}
              onClick={() => setRole(roleKey)}
              className={`px-2.5 py-1 rounded-md text-[11px] font-medium transition-all flex items-center gap-1.5 ${
                isSelected
                  ? 'bg-brand-600 text-white shadow-sm ring-1 ring-white/20'
                  : 'bg-navy-800 text-slate-300 hover:bg-navy-700 hover:text-white'
              }`}
            >
              <span>{roleKey}</span>
            </button>
          );
        })}

        {/* Reset Demo Button */}
        <button
          onClick={() => {
            if (window.confirm('Reset all demo allocations, audit records, and student statuses to default state?')) {
              resetAllData();
            }
          }}
          title="Reset simulated data"
          className="ml-2 px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded text-[11px] flex items-center gap-1 transition-colors"
        >
          <RefreshCw className="w-3 h-3" />
          <span className="hidden md:inline">Reset Demo</span>
        </button>

        {/* Presentation Walkthrough shortcut */}
        <Link
          to="/presentation"
          className="px-2.5 py-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-slate-950 font-bold rounded text-[11px] flex items-center gap-1 shadow-sm transition-all"
        >
          <Sparkles className="w-3 h-3" />
          <span>Presentation Mode</span>
        </Link>
      </div>
    </div>
  );
};
