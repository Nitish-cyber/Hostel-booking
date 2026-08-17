import React from 'react';

export const CompatibilityScore = ({ score = 85, size = 'md', showLabel = true }) => {
  const getScoreColor = (val) => {
    if (val >= 85) return 'text-emerald-600 bg-emerald-50 border-emerald-200 ring-emerald-500/20';
    if (val >= 70) return 'text-blue-600 bg-blue-50 border-blue-200 ring-blue-500/20';
    if (val >= 60) return 'text-amber-700 bg-amber-50 border-amber-200 ring-amber-500/20';
    return 'text-rose-700 bg-rose-50 border-rose-200 ring-rose-500/20';
  };

  const sizeClasses = {
    sm: 'text-xs px-2 py-0.5 font-bold',
    md: 'text-sm px-2.5 py-1 font-bold',
    lg: 'text-xl px-4 py-2 font-black',
    xl: 'text-3xl p-4 font-black'
  };

  return (
    <div className="inline-flex items-center gap-1.5">
      <span
        className={`inline-flex items-center justify-center rounded-lg border font-mono ring-1 ring-inset ${getScoreColor(
          score
        )} ${sizeClasses[size] || sizeClasses.md}`}
      >
        {score}%
      </span>
      {showLabel && (
        <span className="text-xs font-semibold text-slate-500 hidden sm:inline">
          {score >= 85 ? 'High Alignment' : score >= 70 ? 'Compatible' : score >= 60 ? 'Moderate' : 'Conflict Risk'}
        </span>
      )}
    </div>
  );
};
