import React from 'react';
import { Building2, Users, Bed, CheckCircle2, ChevronRight, Shield, AlertTriangle } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export const HostelCard = ({ hostel, onSelect }) => {
  const occupancyPercent = hostel.occupancyRate || Math.round((hostel.occupied / hostel.capacity) * 100);

  return (
    <div
      onClick={() => onSelect && onSelect(hostel)}
      className="bg-white rounded-xl border border-slate-200 p-5 shadow-card hover:shadow-card-hover transition-all cursor-pointer flex flex-col justify-between group"
    >
      <div>
        <div className="flex items-start justify-between gap-2 mb-3">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-700">
                {hostel.code}
              </span>
              <span className="text-xs font-semibold text-slate-500">{hostel.type}</span>
            </div>
            <h3 className="text-base font-bold text-slate-900 mt-1 group-hover:text-brand-600 transition-colors">
              {hostel.name}
            </h3>
          </div>

          <StatusBadge status={hostel.status} size="xs" />
        </div>

        <p className="text-xs text-slate-500 line-clamp-2 mb-4 leading-relaxed">
          {hostel.description}
        </p>

        {/* Capacity Bar */}
        <div className="space-y-1.5 mb-4">
          <div className="flex items-center justify-between text-xs font-medium">
            <span className="text-slate-500">Occupancy</span>
            <span className="text-slate-900 font-bold">{occupancyPercent}%</span>
          </div>
          <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden flex">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                occupancyPercent >= 90
                  ? 'bg-rose-500'
                  : occupancyPercent >= 75
                  ? 'bg-brand-500'
                  : 'bg-emerald-500'
              }`}
              style={{ width: `${occupancyPercent}%` }}
            />
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-slate-50 rounded-lg text-center text-xs">
          <div>
            <span className="block text-[10px] text-slate-400 font-medium uppercase">Capacity</span>
            <span className="font-bold text-slate-800">{hostel.capacity}</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-medium uppercase">Occupied</span>
            <span className="font-bold text-slate-800">{hostel.occupied}</span>
          </div>
          <div>
            <span className="block text-[10px] text-slate-400 font-medium uppercase">Available</span>
            <span className="font-bold text-emerald-600">{hostel.available}</span>
          </div>
        </div>
      </div>

      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-brand-600 font-semibold">
        <span>{hostel.blocks?.length || 3} Blocks • View Inventory</span>
        <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
      </div>
    </div>
  );
};
