import React from 'react';
import { ShieldCheck, Edit3, CheckCircle2, Sliders, AlertCircle, FileSpreadsheet } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export const AuditTimeline = ({ logs = [] }) => {
  const getActionIcon = (category) => {
    switch (category) {
      case 'Approval': return CheckCircle2;
      case 'Override': return Edit3;
      case 'Engine': return Sliders;
      case 'Eligibility': return ShieldCheck;
      default: return AlertCircle;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Approval': return 'text-emerald-600 bg-emerald-50 border-emerald-200';
      case 'Override': return 'text-indigo-600 bg-indigo-50 border-indigo-200';
      case 'Engine': return 'text-blue-600 bg-blue-50 border-blue-200';
      case 'Eligibility': return 'text-amber-600 bg-amber-50 border-amber-200';
      default: return 'text-slate-600 bg-slate-50 border-slate-200';
    }
  };

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 uppercase font-semibold">
              <th className="py-3 px-4">Date & Time</th>
              <th className="py-3 px-4">Authorized User / Role</th>
              <th className="py-3 px-4">Action Event</th>
              <th className="py-3 px-4">Student & Hostel</th>
              <th className="py-3 px-4">Change Delta</th>
              <th className="py-3 px-4">Documented Institutional Reason</th>
              <th className="py-3 px-4 text-center">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-slate-700">
            {logs.map((log) => {
              const Icon = getActionIcon(log.category);
              const badgeStyle = getCategoryColor(log.category);

              return (
                <tr key={log.id} className="hover:bg-slate-50/70 transition-colors">
                  <td className="py-3 px-4 whitespace-nowrap">
                    <span className="font-bold text-slate-900 block">{log.date}</span>
                    <span className="text-[11px] text-slate-400 font-mono">{log.time}</span>
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 block">{log.user}</span>
                    <span className="text-[11px] text-slate-500">{log.role}</span>
                  </td>

                  <td className="py-3 px-4">
                    <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border font-semibold text-[11px] ${badgeStyle}`}>
                      <Icon className="w-3.5 h-3.5 flex-shrink-0" />
                      <span>{log.action}</span>
                    </span>
                  </td>

                  <td className="py-3 px-4">
                    <span className="font-bold text-slate-900 block">{log.studentName}</span>
                    <span className="text-[11px] text-slate-500 font-mono">{log.hostel}</span>
                  </td>

                  <td className="py-3 px-4 text-[11px]">
                    <div className="space-y-0.5 font-mono">
                      <div className="text-rose-600 line-through truncate max-w-[140px]" title={log.previousValue}>
                        {log.previousValue}
                      </div>
                      <div className="text-emerald-700 font-semibold truncate max-w-[140px]" title={log.newValue}>
                        → {log.newValue}
                      </div>
                    </div>
                  </td>

                  <td className="py-3 px-4 max-w-xs">
                    <p className="text-slate-800 leading-relaxed italic bg-slate-50 p-2 rounded border border-slate-200">
                      "{log.reason}"
                    </p>
                  </td>

                  <td className="py-3 px-4 text-center">
                    <StatusBadge status={log.status} size="xs" />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
