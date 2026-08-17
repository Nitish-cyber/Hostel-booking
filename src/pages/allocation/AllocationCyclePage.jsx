import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { KpiCard } from '../../components/common/KpiCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { GenerationSimulationModal } from '../../components/allocation/GenerationSimulationModal';
import { PublicationChecklistModal } from '../../components/allocation/PublicationChecklistModal';
import {
  GitBranch,
  Play,
  CheckCircle2,
  Clock,
  Send,
  Users,
  ShieldCheck,
  Building2,
  AlertTriangle,
  ArrowRight
} from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';

export const AllocationCyclePage = () => {
  const { metrics, systemConfig } = useApp();
  const navigate = useNavigate();

  const [isSimModalOpen, setIsSimModalOpen] = useState(false);
  const [isPubModalOpen, setIsPubModalOpen] = useState(false);

  const cycleMilestones = [
    { title: '1. Application Window', dates: '10 – 14 Aug 2026', status: 'Completed', detail: 'Preference collection and student profile registry' },
    { title: '2. Eligibility Validation', dates: '13 – 15 Aug 2026', status: 'Completed', detail: 'Senate rule check against distance & fees' },
    { title: '3. Constraint Draft Generation', dates: '15 Aug 2026', status: 'Completed', detail: 'Multi-objective bed allotment & roommate compatibility' },
    { title: '4. Warden Review & Overrides', dates: '16 – 17 Aug 2026', status: systemConfig.isPublished ? 'Completed' : 'In Progress', detail: 'Documented human verification by authorized officials' },
    { title: '5. Pre-Publication Checklist', dates: '17 Aug 2026', status: systemConfig.isPublished ? 'Completed' : 'Ready', detail: '7-point institutional readiness clearance' },
    { title: '6. Official Publication', dates: '18 Aug 2026', status: systemConfig.isPublished ? 'Completed' : 'Pending', detail: 'Final orders active and letters downloadable' }
  ];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="2026–27 Hostel Allocation Cycle"
        subtitle="End-to-end institutional lifecycle tracking, milestone stages, and batch execution"
        badge={<StatusBadge status={systemConfig.cycleStatus} size="md" />}
        breadcrumbs={['Allocation Engine', 'Cycle Management']}
        actions={
          <div className="flex items-center gap-2">
            <button
              onClick={() => setIsSimModalOpen(true)}
              className="px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span>Simulate Optimization Engine</span>
            </button>

            <button
              onClick={() => setIsPubModalOpen(true)}
              className="px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm flex items-center gap-1.5 transition-colors"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Open Publication Center</span>
            </button>
          </div>
        }
      />

      {/* KPI Counters */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Applications</span>
          <span className="text-2xl font-bold text-slate-900 font-sans">{metrics.totalApplications || 2450}</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Eligible</span>
          <span className="text-2xl font-bold text-emerald-600 font-sans">{metrics.eligibleStudents || 2212}</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Ineligible</span>
          <span className="text-2xl font-bold text-rose-600 font-sans">{metrics.ineligibleStudents || 175}</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Draft Allocated</span>
          <span className="text-2xl font-bold text-brand-600 font-sans">{metrics.allocatedStudents || 2034}</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Waiting List</span>
          <span className="text-2xl font-bold text-amber-600 font-sans">{metrics.waitingListCount || 178}</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Requires Attention</span>
          <span className="text-2xl font-bold text-rose-600 font-sans">63</span>
        </div>
      </div>

      {/* Timeline Milestones */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card space-y-4">
        <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
          Allocation Lifecycle Milestone Stages
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          {cycleMilestones.map((m, idx) => (
            <div
              key={idx}
              className={`p-4 rounded-xl border transition-all ${
                m.status === 'Completed'
                  ? 'bg-slate-50 border-slate-200'
                  : m.status === 'In Progress'
                  ? 'bg-amber-50/70 border-amber-300 ring-1 ring-amber-400/30'
                  : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-bold text-slate-900 text-sm">{m.title}</h4>
                <StatusBadge status={m.status} size="xs" />
              </div>
              <p className="text-[11px] text-slate-400 font-mono mb-2">{m.dates}</p>
              <p className="text-slate-600 leading-relaxed">{m.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Action shortcuts */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Link
          to="/allocation/draft"
          className="p-4 bg-white rounded-xl border border-slate-200 hover:border-brand-300 shadow-card flex items-center justify-between text-xs group"
        >
          <div>
            <h4 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
              Inspect Draft Allocations Table
            </h4>
            <p className="text-slate-500 mt-0.5">Explore 2,034 proposed bed assignments</p>
          </div>
          <ArrowRight className="w-4 h-4 text-brand-600 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/allocation/review"
          className="p-4 bg-white rounded-xl border border-slate-200 hover:border-brand-300 shadow-card flex items-center justify-between text-xs group"
        >
          <div>
            <h4 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
              Warden Review Queue
            </h4>
            <p className="text-slate-500 mt-0.5">Handle cases requiring special attention</p>
          </div>
          <ArrowRight className="w-4 h-4 text-brand-600 group-hover:translate-x-1 transition-transform" />
        </Link>

        <Link
          to="/waiting-list"
          className="p-4 bg-white rounded-xl border border-slate-200 hover:border-brand-300 shadow-card flex items-center justify-between text-xs group"
        >
          <div>
            <h4 className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
              Waiting List Queue
            </h4>
            <p className="text-slate-500 mt-0.5">178 prioritized candidates</p>
          </div>
          <ArrowRight className="w-4 h-4 text-brand-600 group-hover:translate-x-1 transition-transform" />
        </Link>
      </div>

      {/* Modals */}
      <GenerationSimulationModal
        isOpen={isSimModalOpen}
        onClose={() => setIsSimModalOpen(false)}
        onComplete={() => navigate('/allocation/draft')}
      />

      <PublicationChecklistModal
        isOpen={isPubModalOpen}
        onClose={() => setIsPubModalOpen(false)}
        onPublished={() => navigate('/allocation/published')}
      />
    </div>
  );
};
