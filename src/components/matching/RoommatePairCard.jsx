import React from 'react';
import { CompatibilityScore } from './CompatibilityScore';
import { StatusBadge } from '../common/StatusBadge';
import { User, CheckCircle2, AlertTriangle, ArrowRight } from 'lucide-react';

export const RoommatePairCard = ({ pair, onReview }) => {
  const isConflict = pair.compatibilityScore < 65;

  return (
    <div className={`bg-white rounded-xl border p-5 shadow-card hover:shadow-card-hover transition-all ${
      isConflict ? 'border-amber-300 ring-1 ring-amber-400/20' : 'border-slate-200'
    }`}>
      {/* Header with score & badge */}
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-slate-100">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
            {pair.id} • {pair.roomProposed}
          </span>
          <div className="mt-1 flex items-center gap-2">
            <CompatibilityScore score={pair.compatibilityScore} size="md" />
          </div>
        </div>

        <StatusBadge status={pair.status} size="xs" />
      </div>

      {/* Side-by-side Students */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 my-4">
        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-brand-600 text-white font-bold flex items-center justify-center text-xs">
              {pair.student1.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-bold text-xs text-slate-900">{pair.student1.name}</p>
              <p className="text-[10px] text-slate-500">{pair.student1.programme}</p>
            </div>
          </div>
          <div className="mt-2 text-[11px] text-slate-600 font-medium">
            Rhythm: <span className="text-slate-900 font-semibold">{pair.student1.routine}</span>
          </div>
        </div>

        <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-indigo-600 text-white font-bold flex items-center justify-center text-xs">
              {pair.student2.name.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
              <p className="font-bold text-xs text-slate-900">{pair.student2.name}</p>
              <p className="text-[10px] text-slate-500">{pair.student2.programme}</p>
            </div>
          </div>
          <div className="mt-2 text-[11px] text-slate-600 font-medium">
            Rhythm: <span className="text-slate-900 font-semibold">{pair.student2.routine}</span>
          </div>
        </div>
      </div>

      {/* Synergies or Conflicts */}
      <div className="space-y-1.5 text-xs">
        {pair.synergies?.slice(0, 2).map((syn, idx) => (
          <div key={idx} className="flex items-center gap-2 text-emerald-700">
            <CheckCircle2 className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-[11px] font-medium leading-tight">{syn}</span>
          </div>
        ))}

        {pair.conflicts?.map((conf, idx) => (
          <div key={idx} className="flex items-center gap-2 text-rose-700 bg-rose-50 p-2 rounded-md border border-rose-200">
            <AlertTriangle className="w-3.5 h-3.5 flex-shrink-0" />
            <span className="text-[11px] font-semibold leading-tight">{conf}</span>
          </div>
        ))}
      </div>

      {onReview && (
        <div className="mt-4 pt-3 border-t border-slate-100 flex justify-end">
          <button
            onClick={() => onReview(pair)}
            className="text-xs font-semibold text-brand-600 hover:text-brand-800 flex items-center gap-1"
          >
            <span>Analyze Pair Breakdown</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      )}
    </div>
  );
};
