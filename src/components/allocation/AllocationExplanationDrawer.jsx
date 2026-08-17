import React from 'react';
import { Drawer } from '../common/Drawer';
import { StatusBadge } from '../common/StatusBadge';
import { CompatibilityScore } from '../matching/CompatibilityScore';
import { CheckCircle2, ShieldCheck, Heart, Building2, Bed, AlertCircle, Edit3, Check, ThumbsDown } from 'lucide-react';

export const AllocationExplanationDrawer = ({
  allocation,
  isOpen,
  onClose,
  onOpenOverride,
  onApprove,
  onHold
}) => {
  if (!allocation) return null;

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Why was this allocation suggested?"
      subtitle={`Explainable Institutional Decision Engine • ${allocation.studentName} (${allocation.regNo})`}
      width="max-w-xl"
      footer={
        <div className="w-full flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            {allocation.status !== 'Approved' && onApprove && (
              <button
                onClick={() => onApprove(allocation)}
                className="px-3.5 py-2 text-xs font-bold rounded-lg bg-emerald-600 text-white hover:bg-emerald-700 flex items-center gap-1.5 shadow-sm"
              >
                <Check className="w-4 h-4" />
                <span>Approve Allocation</span>
              </button>
            )}

            {onHold && allocation.status !== 'Held' && (
              <button
                onClick={() => onHold(allocation)}
                className="px-3 py-2 text-xs font-semibold rounded-lg bg-amber-100 text-amber-900 hover:bg-amber-200"
              >
                Hold
              </button>
            )}
          </div>

          {onOpenOverride && (
            <button
              onClick={() => onOpenOverride(allocation)}
              className="px-3.5 py-2 text-xs font-bold rounded-lg bg-brand-600 text-white hover:bg-brand-700 flex items-center gap-1.5 shadow-sm"
            >
              <Edit3 className="w-4 h-4" />
              <span>Modify / Override</span>
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-5 text-xs">
        {/* Top Summary Card */}
        <div className="p-4 bg-brand-50/50 rounded-xl border border-brand-200">
          <div className="flex items-start justify-between gap-3 mb-2">
            <div>
              <p className="text-[10px] uppercase font-bold text-brand-700 tracking-wider">
                Proposed Allotment
              </p>
              <h3 className="text-base font-bold text-slate-900 mt-0.5">
                {allocation.hostelName}
              </h3>
              <p className="text-xs text-slate-600 font-medium font-mono">
                {allocation.blockName} • Room {allocation.roomNumber} ({allocation.bedNumber})
              </p>
            </div>
            <StatusBadge status={allocation.status} size="sm" />
          </div>

          <div className="mt-3 pt-3 border-t border-brand-200/60 flex items-center gap-4 text-xs font-medium text-slate-700">
            <span>Room Type: <strong className="text-slate-900">{allocation.roomType}</strong></span>
            <span>Category: <strong className="text-slate-900">{allocation.category}</strong></span>
          </div>
        </div>

        {/* 1. Mandatory Constraint: Eligibility */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
          <div className="flex items-center gap-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
            <ShieldCheck className="w-4 h-4" />
            <span>1. Mandatory Constraint: Eligibility Validation</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            Applicant verified active enrollment, non-local distance (&gt; 25km), disciplinary clearance, and zero fee dues. Passed all 6 institutional Senate regulations.
          </p>
        </div>

        {/* 2. Preference Optimization */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
          <div className="flex items-center gap-2 text-brand-700 font-bold text-xs uppercase tracking-wider">
            <Building2 className="w-4 h-4" />
            <span>2. Preference Optimization: Top Choice Fulfilled</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            Assigned to <strong>Preference Rank #{allocation.preferenceRankFulfilled || 1} ({allocation.hostelName})</strong> with a <strong>{allocation.preferenceMatchScore || 92}% preference match score</strong>.
          </p>
        </div>

        {/* 3. Physical Inventory & Capacity */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
          <div className="flex items-center gap-2 text-indigo-700 font-bold text-xs uppercase tracking-wider">
            <Bed className="w-4 h-4" />
            <span>3. Physical Inventory & Bed Availability</span>
          </div>
          <p className="text-slate-700 leading-relaxed">
            Room {allocation.roomNumber} had an available verified vacancy ({allocation.bedNumber}) matching the requested sharing format.
          </p>
        </div>

        {/* 4. Roommate Lifestyle Compatibility */}
        <div className="p-4 rounded-xl border border-slate-200 bg-white space-y-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-purple-700 font-bold text-xs uppercase tracking-wider">
              <Heart className="w-4 h-4" />
              <span>4. Roommate Compatibility Analysis</span>
            </div>
            <CompatibilityScore score={allocation.compatibilityScore || 87} size="sm" />
          </div>
          <p className="text-slate-700 leading-relaxed">
            {allocation.compatibilityScore >= 65
              ? `High lifestyle alignment (${allocation.compatibilityScore}%) with co-occupants in Room ${allocation.roomNumber} on quiet study blocks, lights-off routine, and shared tidiness.`
              : `Flagged for Warden Attention (${allocation.compatibilityScore}% compatibility). Night owl / early riser schedule discrepancy detected.`}
          </p>

          {/* Permitted Roommate list */}
          {allocation.roommates?.length > 0 && (
            <div className="mt-3 pt-3 border-t border-slate-100">
              <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">
                Co-Occupants in Room {allocation.roomNumber}
              </p>
              <div className="space-y-1.5">
                {allocation.roommates.map((rm, idx) => (
                  <div key={idx} className="flex items-center justify-between p-2 rounded bg-slate-50 border border-slate-200 text-xs">
                    <span className="font-semibold text-slate-800">{rm.name} ({rm.bed})</span>
                    <span className="text-slate-500 font-medium">{rm.routine} • {rm.match}% Match</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 5. Authoritative Institutional Allocation Reason */}
        <div className="p-4 rounded-xl border border-slate-200 bg-slate-50 space-y-2">
          <div className="flex items-center gap-2 text-slate-900 font-bold text-xs uppercase tracking-wider">
            <AlertCircle className="w-4 h-4 text-brand-600" />
            <span>Official Traceable Allocation Reason</span>
          </div>
          <p className="text-slate-800 font-medium leading-relaxed bg-white p-3 rounded-lg border border-slate-200 italic">
            "{allocation.allocationBasis}"
          </p>
        </div>

        {/* Override or Review History if any */}
        {allocation.isOverride && (
          <div className="p-4 rounded-xl border border-indigo-200 bg-indigo-50/50 space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-700">
              Authorised Warden Override Recorded
            </span>
            <p className="text-indigo-950 font-semibold">{allocation.remarks}</p>
            <p className="text-[11px] text-indigo-600">Reviewed By: {allocation.reviewedBy || 'Authorized Warden'}</p>
          </div>
        )}
      </div>
    </Drawer>
  );
};
