import React from 'react';
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  ResponsiveContainer,
  Tooltip
} from 'recharts';

export const CompatibilityRadar = ({
  breakdown = [
    { subject: 'Study Schedule', score: 91, fullMark: 100 },
    { subject: 'Sleep Routine', score: 82, fullMark: 100 },
    { subject: 'Room Environment', score: 88, fullMark: 100 },
    { subject: 'Cleanliness', score: 86, fullMark: 100 },
    { subject: 'Social Habits', score: 90, fullMark: 100 }
  ],
  studentAName = 'Student A',
  studentBName = 'Student B'
}) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-card space-y-4">
      <div className="flex items-center justify-between pb-3 border-b border-slate-100">
        <div>
          <h4 className="text-sm font-bold text-slate-900">
            Multidimensional Lifestyle Compatibility
          </h4>
          <p className="text-xs text-slate-500">
            Evaluating non-sensitive lifestyle alignment across 5 approved dimensions
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
        {/* Radar Chart */}
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart data={breakdown}>
              <PolarGrid stroke="#e2e8f0" />
              <PolarAngleAxis
                dataKey="subject"
                tick={{ fill: '#475569', fontSize: 11, fontWeight: 500 }}
              />
              <PolarRadiusAxis
                angle={30}
                domain={[0, 100]}
                tick={{ fill: '#94a3b8', fontSize: 10 }}
              />
              <Radar
                name="Compatibility %"
                dataKey="score"
                stroke="#2563eb"
                fill="#3b82f6"
                fillOpacity={0.4}
              />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-900 text-white px-3 py-1.5 rounded-lg text-xs shadow-lg">
                        <p className="font-bold">{payload[0].payload.subject}</p>
                        <p className="text-brand-300 font-semibold">{payload[0].value}% Compatibility</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* Progress Breakdown Bars */}
        <div className="space-y-3">
          {breakdown.map((item, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-700">{item.subject}</span>
                <span className="font-bold text-slate-900 font-mono">{item.score}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    item.score >= 85
                      ? 'bg-emerald-500'
                      : item.score >= 70
                      ? 'bg-blue-500'
                      : item.score >= 60
                      ? 'bg-amber-500'
                      : 'bg-rose-500'
                  }`}
                  style={{ width: `${item.score}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
