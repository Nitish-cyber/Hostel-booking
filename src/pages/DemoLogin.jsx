import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Building2, User, UserCheck, Shield, Sparkles, ArrowRight, CheckCircle2, Lock, Scale } from 'lucide-react';

export const DemoLogin = () => {
  const { setRole, ROLES } = useAuth();
  const navigate = useNavigate();

  const handleRoleSelect = (roleKey) => {
    setRole(roleKey);
    if (roleKey === 'Student') {
      navigate('/student');
    } else {
      navigate('/dashboard');
    }
  };

  const roleDetails = [
    {
      role: 'Student',
      user: 'Rahul Sharma',
      desc: 'Submit preferences, view eligibility validation, preview roommate compatibility, and download official allocation letter.',
      icon: User,
      color: 'border-blue-200 bg-blue-50/50 hover:border-blue-400 hover:bg-blue-50',
      badge: 'Primary Scenario',
      badgeColor: 'bg-blue-100 text-blue-800'
    },
    {
      role: 'Warden',
      user: 'Dr. K. Ramanathan',
      desc: 'Review draft recommendations, resolve low-compatibility flags, approve allocations, and record documented overrides.',
      icon: UserCheck,
      color: 'border-emerald-200 bg-emerald-50/50 hover:border-emerald-400 hover:bg-emerald-50',
      badge: 'Control Center',
      badgeColor: 'bg-emerald-100 text-emerald-800'
    },
    {
      role: 'Chief Warden',
      user: 'Prof. S. Sen',
      desc: 'Oversee cross-hostel balance, verify 7-point readiness checklist, authorize policy exceptions, and publish final allocation.',
      icon: Shield,
      color: 'border-purple-200 bg-purple-50/50 hover:border-purple-400 hover:bg-purple-50',
      badge: 'Council Chair',
      badgeColor: 'bg-purple-100 text-purple-800'
    },
    {
      role: 'Hostel Administrator',
      user: 'M. Verma',
      desc: 'Manage 8 hostel inventories, 1,460 rooms, 4,820 beds, maintenance flags, and block/floor configurations.',
      icon: Building2,
      color: 'border-amber-200 bg-amber-50/50 hover:border-amber-400 hover:bg-amber-50',
      badge: 'Estates & Inventory',
      badgeColor: 'bg-amber-100 text-amber-800'
    },
    {
      role: 'Dean / Student Welfare',
      user: 'Prof. R. K. Gupta',
      desc: 'High-level institutional dashboards, preference satisfaction rates, override distributions, and Senate governance reports.',
      icon: Scale,
      color: 'border-indigo-200 bg-indigo-50/50 hover:border-indigo-400 hover:bg-indigo-50',
      badge: 'Executive Oversight',
      badgeColor: 'bg-indigo-100 text-indigo-800'
    },
    {
      role: 'System Administrator',
      user: 'Tech & Governance Cell',
      desc: 'Configure multi-factor compatibility weights, Senate rule thresholds, quota parameters, and inspect audit logs.',
      icon: Sparkles,
      color: 'border-slate-300 bg-slate-100/60 hover:border-slate-400 hover:bg-slate-100',
      badge: 'System Governance',
      badgeColor: 'bg-slate-200 text-slate-800'
    }
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-12 px-4 sm:px-6 lg:px-8 flex flex-col justify-center items-center">
      <div className="max-w-4xl w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="w-14 h-14 mx-auto rounded-2xl bg-brand-600 flex items-center justify-center text-white shadow-lg mb-3">
            <Building2 className="w-8 h-8" />
          </div>
          <h1 className="text-3xl font-extrabold text-slate-950 font-sans tracking-tight">
            Smart Hostel Allocation
          </h1>
          <p className="mt-1 text-base font-semibold text-brand-700">
            "Transparent Allocation. Better Matching. Stronger Governance."
          </p>
          <div className="mt-2 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-200/80 text-slate-700 text-xs font-semibold">
            <Lock className="w-3 h-3 text-slate-500" />
            <span>Prototype Environment — Simulated Institutional Data</span>
          </div>
        </div>

        {/* Role Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {roleDetails.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.role}
                onClick={() => handleRoleSelect(item.role)}
                className={`p-5 rounded-2xl border-2 transition-all cursor-pointer shadow-sm hover:shadow-card-hover flex flex-col justify-between group ${item.color}`}
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="p-2 rounded-xl bg-white shadow-xs text-slate-800 border border-slate-200">
                      <Icon className="w-5 h-5 text-brand-600" />
                    </div>
                    <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${item.badgeColor}`}>
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {item.role}
                  </h3>
                  <p className="text-xs font-semibold text-slate-700 mb-2">{item.user}</p>
                  <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
                </div>

                <div className="mt-5 pt-3 border-t border-slate-200/60 flex items-center justify-between text-xs font-bold text-brand-600 group-hover:translate-x-0.5 transition-transform">
                  <span>Enter as {item.role.split(' ')[0]}</span>
                  <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            );
          })}
        </div>

        {/* Presentation Walkthrough Shortcut */}
        <div className="p-4 bg-white rounded-xl border border-amber-300 shadow-card flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-slate-900">Conducting a presentation for University Authorities?</p>
              <p className="text-slate-500">Launch the 11-step interactive presentation flow designed for Deans, Chief Wardens & Management.</p>
            </div>
          </div>

          <button
            onClick={() => navigate('/presentation')}
            className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold rounded-lg shadow-xs flex items-center gap-1.5 flex-shrink-0 transition-colors"
          >
            <span>Launch Presentation Mode</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};
