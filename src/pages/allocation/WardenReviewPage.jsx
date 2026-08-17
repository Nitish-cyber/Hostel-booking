import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { KpiCard } from '../../components/common/KpiCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { CompatibilityScore } from '../../components/matching/CompatibilityScore';
import { OverrideModal } from '../../components/allocation/OverrideModal';
import { AllocationExplanationDrawer } from '../../components/allocation/AllocationExplanationDrawer';
import {
  AlertTriangle,
  CheckCircle2,
  Edit3,
  ShieldCheck,
  Building2,
  Users,
  Eye,
  Check,
  Pause,
  ArrowRight,
  Filter
} from 'lucide-react';

export const WardenReviewPage = () => {
  const { allocations, approveAllocation, holdAllocation, metrics } = useApp();
  const { currentUser } = useAuth();

  const [selectedAllocation, setSelectedAllocation] = useState(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [overrideTarget, setOverrideTarget] = useState(null);

  // Priority Queue: Cases needing attention
  const priorityCases = allocations.filter(
    a => a.status === 'Review Required' || a.status === 'Suggested' || a.compatibilityScore < 65 || a.isOverride
  );

  const handleApprove = (alloc) => {
    approveAllocation(alloc.id, 'Approved by Warden after manual review.', currentUser.name);
    if (selectedAllocation?.id === alloc.id) {
      setSelectedAllocation({ ...selectedAllocation, status: 'Approved' });
    }
  };

  const handleHold = (alloc) => {
    const reason = window.prompt('Enter reason for hold:', 'Schedule mismatch requiring physical room swap');
    if (reason) {
      holdAllocation(alloc.id, reason, currentUser.name);
      if (selectedAllocation?.id === alloc.id) {
        setSelectedAllocation({ ...selectedAllocation, status: 'Held', remarks: `Put on hold: ${reason}` });
      }
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Warden Review & Priority Decision Queue"
        subtitle={`Authorized human review center for ${currentUser.name} (${currentUser.role})`}
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">{priorityCases.length} Cases Requiring Attention</span>}
        breadcrumbs={['Allocation Engine', 'Warden Review']}
      />

      {/* Progress Bars Row (Section 27) */}
      <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500">
          Institutional Allocation Progress Pipeline
        </h3>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Application</span>
              <span className="text-slate-900">92%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full w-[92%]" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Eligibility</span>
              <span className="text-slate-900">88%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full w-[88%]" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Draft Alloc</span>
              <span className="text-slate-900">76%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-brand-500 rounded-full w-[76%]" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Warden Review</span>
              <span className="text-amber-700 font-bold">58%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-amber-500 rounded-full w-[58%]" />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between font-semibold">
              <span className="text-slate-700">Publication</span>
              <span className="text-slate-900">22%</span>
            </div>
            <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div className="h-full bg-slate-400 rounded-full w-[22%]" />
            </div>
          </div>
        </div>
      </div>

      {/* Priority Queue Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              High-Priority Review Queue ({priorityCases.length} Action Items)
            </h3>
            <p className="text-xs text-slate-500">
              Low-compatibility flags, medical requests, and manual override verification
            </p>
          </div>
        </div>

        <div className="space-y-3">
          {priorityCases.map((alloc) => {
            const isLowCompat = alloc.compatibilityScore < 65;
            const isModified = alloc.isOverride;

            return (
              <div
                key={alloc.id}
                onClick={() => {
                  setSelectedAllocation(alloc);
                  setIsDrawerOpen(true);
                }}
                className={`p-4 rounded-xl border bg-white shadow-card hover:shadow-card-hover transition-all cursor-pointer flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                  isLowCompat
                    ? 'border-amber-300 ring-1 ring-amber-400/20'
                    : isModified
                    ? 'border-indigo-300 bg-indigo-50/20'
                    : 'border-slate-200'
                }`}
              >
                {/* Student info */}
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-50 text-brand-700 font-bold flex items-center justify-center text-sm flex-shrink-0">
                    {alloc.studentName[0]}
                  </div>

                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h4 className="font-bold text-sm text-slate-900">{alloc.studentName}</h4>
                      <span className="text-[11px] font-mono text-slate-500">({alloc.regNo})</span>
                      <StatusBadge status={alloc.status} size="xs" />
                    </div>

                    <p className="text-xs text-slate-600">
                      {alloc.programme} • Category: {alloc.category}
                    </p>

                    <p className="text-xs font-semibold text-brand-700">
                      Assigned: {alloc.hostelName} / Room {alloc.roomNumber} ({alloc.bedNumber})
                    </p>
                  </div>
                </div>

                {/* Compatibility & Issue description */}
                <div className="md:text-right space-y-1 text-xs">
                  <div className="flex md:justify-end items-center gap-2">
                    <span className="text-[11px] text-slate-500 font-medium">Roommate Compatibility:</span>
                    <CompatibilityScore score={alloc.compatibilityScore || 88} size="sm" />
                  </div>

                  {isLowCompat && (
                    <div className="inline-flex items-center gap-1.5 text-amber-800 bg-amber-50 px-2 py-0.5 rounded border border-amber-200 font-semibold text-[11px]">
                      <AlertTriangle className="w-3.5 h-3.5" />
                      <span>Schedule Mismatch Detected</span>
                    </div>
                  )}

                  {isModified && (
                    <div className="inline-flex items-center gap-1.5 text-indigo-800 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-200 font-semibold text-[11px]">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      <span>Override Logged: {alloc.remarks}</span>
                    </div>
                  )}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 pt-2 md:pt-0 border-t md:border-t-0 border-slate-100" onClick={(e) => e.stopPropagation()}>
                  {alloc.status !== 'Approved' && (
                    <button
                      onClick={() => handleApprove(alloc)}
                      className="px-3 py-1.5 rounded-lg bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 flex items-center gap-1 shadow-xs"
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Approve</span>
                    </button>
                  )}

                  <button
                    onClick={() => setOverrideTarget(alloc)}
                    className="px-3 py-1.5 rounded-lg bg-brand-600 text-white font-bold text-xs hover:bg-brand-700 flex items-center gap-1 shadow-xs"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Override / Swap</span>
                  </button>

                  <button
                    onClick={() => {
                      setSelectedAllocation(alloc);
                      setIsDrawerOpen(true);
                    }}
                    className="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 font-semibold text-xs hover:bg-slate-200"
                  >
                    <Eye className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Side Drawer */}
      <AllocationExplanationDrawer
        allocation={selectedAllocation}
        isOpen={isDrawerOpen}
        onClose={() => setIsDrawerOpen(false)}
        onOpenOverride={(alloc) => {
          setIsDrawerOpen(false);
          setOverrideTarget(alloc);
        }}
        onApprove={handleApprove}
        onHold={handleHold}
      />

      {/* Override Modal */}
      {overrideTarget && (
        <OverrideModal
          allocation={overrideTarget}
          isOpen={Boolean(overrideTarget)}
          onClose={() => setOverrideTarget(null)}
          onComplete={(updated) => {
            setSelectedAllocation(updated);
          }}
        />
      )}
    </div>
  );
};
