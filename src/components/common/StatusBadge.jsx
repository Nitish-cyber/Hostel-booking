import React from 'react';

const STATUS_STYLES = {
  // Application & Allocation statuses
  'Eligible': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Approved': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Published': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Operational': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Available': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Pass': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Active': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Completed': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Recommended': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',
  'Recommended Match': 'bg-emerald-50 text-emerald-700 border-emerald-200 ring-emerald-600/20',

  // Pending / Review statuses
  'Under Review': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Under Verification': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Under Warden Review': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Review Required': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Pending Allocation': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Pending': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Pending Verification': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Near Capacity': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Partially Occupied': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Held': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Active Waiting': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',
  'Waiting List': 'bg-amber-50 text-amber-800 border-amber-200 ring-amber-600/20',

  // Ineligible / Rejected / Conflict statuses
  'Ineligible': 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/20',
  'Rejected': 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/20',
  'Fail': 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/20',
  'Full': 'bg-slate-100 text-slate-800 border-slate-300 ring-slate-600/20',
  'Conflict': 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/20',
  'High Priority': 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/20',
  'Maintenance': 'bg-rose-50 text-rose-700 border-rose-200 ring-rose-600/20',
  'Blocked': 'bg-slate-100 text-slate-700 border-slate-300 ring-slate-600/20',

  // Blue Informational / Draft / Modified
  'Draft': 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-600/20',
  'Draft Prepared': 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-600/20',
  'Draft Allocated': 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-600/20',
  'Suggested': 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-600/20',
  'Submitted': 'bg-blue-50 text-blue-700 border-blue-200 ring-blue-600/20',
  'Modified': 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-600/20',
  'Override': 'bg-indigo-50 text-indigo-700 border-indigo-200 ring-indigo-600/20',
  'Reserved': 'bg-purple-50 text-purple-700 border-purple-200 ring-purple-600/20'
};

const DOT_COLORS = {
  'Eligible': 'bg-emerald-500',
  'Approved': 'bg-emerald-500',
  'Published': 'bg-emerald-500',
  'Operational': 'bg-emerald-500',
  'Available': 'bg-emerald-500',
  'Pass': 'bg-emerald-500',
  'Active': 'bg-emerald-500',
  'Under Review': 'bg-amber-500',
  'Under Verification': 'bg-amber-500',
  'Under Warden Review': 'bg-amber-500',
  'Review Required': 'bg-amber-500',
  'Pending Verification': 'bg-amber-500',
  'Waiting List': 'bg-amber-500',
  'Ineligible': 'bg-rose-500',
  'Rejected': 'bg-rose-500',
  'Fail': 'bg-rose-500',
  'Maintenance': 'bg-rose-500',
  'Suggested': 'bg-blue-500',
  'Draft': 'bg-blue-500',
  'Draft Prepared': 'bg-blue-500',
  'Modified': 'bg-indigo-500',
  'Override': 'bg-indigo-500'
};

export const StatusBadge = ({ status, showDot = true, size = 'sm', className = '' }) => {
  const normalized = status?.trim() || 'Unknown';
  const style = STATUS_STYLES[normalized] || 'bg-slate-100 text-slate-700 border-slate-200 ring-slate-600/10';
  const dotColor = DOT_COLORS[normalized] || 'bg-slate-400';

  const sizeClasses = {
    xs: 'px-2 py-0.5 text-xs',
    sm: 'px-2.5 py-0.5 text-xs font-medium',
    md: 'px-3 py-1 text-sm font-medium',
    lg: 'px-3.5 py-1.5 text-sm font-semibold'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ring-1 ring-inset ${style} ${sizeClasses[size] || sizeClasses.sm} ${className}`}
    >
      {showDot && (
        <span className={`h-1.5 w-1.5 rounded-full ${dotColor} flex-shrink-0`} />
      )}
      <span>{normalized}</span>
    </span>
  );
};
