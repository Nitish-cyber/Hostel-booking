import React from 'react';
import { ArrowUp, ArrowDown, GripVertical, Building2 } from 'lucide-react';

export const PreferenceRanker = ({
  hostels = [],
  rankedIds = [],
  onChange
}) => {
  const moveUp = (index) => {
    if (index === 0) return;
    const newRanked = [...rankedIds];
    const temp = newRanked[index - 1];
    newRanked[index - 1] = newRanked[index];
    newRanked[index] = temp;
    onChange(newRanked);
  };

  const moveDown = (index) => {
    if (index === rankedIds.length - 1) return;
    const newRanked = [...rankedIds];
    const temp = newRanked[index + 1];
    newRanked[index + 1] = newRanked[index];
    newRanked[index] = temp;
    onChange(newRanked);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between text-xs text-slate-500 mb-1">
        <span>Drag or use arrows to reorder your preference hierarchy:</span>
        <span className="font-semibold text-brand-600">Top item = Preference #1</span>
      </div>

      <div className="space-y-2">
        {rankedIds.map((hostelId, index) => {
          const hostel = hostels.find(h => h.id === hostelId || h.code === hostelId) || {
            id: hostelId,
            code: hostelId,
            name: hostelId,
            type: 'General',
            available: 45
          };

          return (
            <div
              key={hostelId}
              className="flex items-center justify-between p-3.5 bg-white rounded-xl border border-slate-200 shadow-xs hover:border-brand-300 transition-all text-xs"
            >
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center w-7 h-7 rounded-lg bg-brand-50 text-brand-700 font-bold border border-brand-200">
                  #{index + 1}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-900">{hostel.name}</span>
                    <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 font-medium text-slate-600">
                      {hostel.type}
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 mt-0.5">
                    {hostel.description?.slice(0, 75) || `${hostel.available || 50} beds currently available`}...
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveUp(index)}
                  disabled={index === 0}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                  title="Move Up"
                >
                  <ArrowUp className="w-3.5 h-3.5 text-slate-700" />
                </button>
                <button
                  type="button"
                  onClick={() => moveDown(index)}
                  disabled={index === rankedIds.length - 1}
                  className="p-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent transition-colors"
                  title="Move Down"
                >
                  <ArrowDown className="w-3.5 h-3.5 text-slate-700" />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
