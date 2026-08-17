import React from 'react';
import { BookOpen, Moon, Volume2, Sparkles, Users } from 'lucide-react';

export const LifestyleComparison = ({ studentA, studentB }) => {
  if (!studentA || !studentB) return null;

  const comparisonRows = [
    {
      label: 'Study Schedule',
      icon: BookOpen,
      valA: studentA.lifestyle?.studySchedule || 'Evening (8 PM - 12 AM)',
      valB: studentB.lifestyle?.studySchedule || 'Evening (8 PM - 12 AM)'
    },
    {
      label: 'Sleep & Lights-out Routine',
      icon: Moon,
      valA: studentA.lifestyle?.sleepSchedule || '12:00 AM – 7:30 AM',
      valB: studentB.lifestyle?.sleepSchedule || '12:00 AM – 7:30 AM'
    },
    {
      label: 'Room Environment',
      icon: Volume2,
      valA: studentA.lifestyle?.roomEnvironment || 'Quiet Study',
      valB: studentB.lifestyle?.roomEnvironment || 'Quiet Study'
    },
    {
      label: 'Cleanliness Standard',
      icon: Sparkles,
      valA: studentA.lifestyle?.cleanliness || 'High',
      valB: studentB.lifestyle?.cleanliness || 'High'
    },
    {
      label: 'Room Sharing Habits',
      icon: Users,
      valA: studentA.lifestyle?.sharingHabit || 'Collaborative',
      valB: studentB.lifestyle?.sharingHabit || 'Collaborative'
    }
  ];

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-card">
      <div className="p-4 bg-slate-50 border-b border-slate-200">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600">
          Lifestyle Parameter Comparison
        </h4>
      </div>

      <div className="divide-y divide-slate-100 text-xs">
        {comparisonRows.map((row, idx) => {
          const Icon = row.icon;
          const isMatch = row.valA.toLowerCase().split(' ')[0] === row.valB.toLowerCase().split(' ')[0];

          return (
            <div key={idx} className="p-3.5 grid grid-cols-1 md:grid-cols-3 gap-2 items-center hover:bg-slate-50/50">
              <div className="flex items-center gap-2 font-semibold text-slate-700">
                <Icon className="w-4 h-4 text-brand-600 flex-shrink-0" />
                <span>{row.label}</span>
              </div>

              <div className="p-2 bg-slate-50 rounded border border-slate-200 text-slate-800">
                <span className="text-[10px] text-slate-400 block font-medium uppercase">{studentA.name}</span>
                <span className="font-medium">{row.valA}</span>
              </div>

              <div className="p-2 bg-slate-50 rounded border border-slate-200 text-slate-800">
                <span className="text-[10px] text-slate-400 block font-medium uppercase">{studentB.name}</span>
                <span className="font-medium">{row.valB}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
