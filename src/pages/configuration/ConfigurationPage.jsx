import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Sliders, ShieldCheck, HeartHandshake, Percent, Save, RefreshCw, Info } from 'lucide-react';

export const ConfigurationPage = () => {
  const { systemConfig, rules } = useApp();

  const [weights, setWeights] = useState(systemConfig.weights || {
    studySchedule: 25,
    sleepSchedule: 25,
    roomEnvironment: 20,
    cleanliness: 15,
    routineHabits: 15
  });

  const [quotas, setQuotas] = useState(systemConfig.quotas || {
    generalPercent: 40.5,
    obcPercent: 27.0,
    scPercent: 15.0,
    stPercent: 7.5,
    ewsPercent: 10.0,
    pwdHorizontalPercent: 5.0
  });

  const [saved, setSaved] = useState(false);

  const totalWeight = Object.values(weights).reduce((a, b) => a + Number(b), 0);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SectionHeader
        title="System Policy & Algorithm Configuration"
        subtitle="Institutional parameters for compatibility weighting, reservation quotas, and Senate thresholds"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-amber-50 text-amber-800 border border-amber-200">Prototype Configuration</span>}
        breadcrumbs={['Configuration', 'System Policy']}
      />

      <form onSubmit={handleSave} className="space-y-6">
        {/* Compatibility Weights Panel */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <HeartHandshake className="w-4 h-4 text-purple-600" />
                <span>Roommate Compatibility Factor Weights</span>
              </h3>
              <p className="text-xs text-slate-500">
                Adjust the relative mathematical weights of 5 approved non-sensitive lifestyle factors
              </p>
            </div>

            <div className={`px-3 py-1 rounded-lg text-xs font-mono font-bold ${
              totalWeight === 100 ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-rose-50 text-rose-700 border border-rose-200'
            }`}>
              Total: {totalWeight}% / 100%
            </div>
          </div>

          <div className="space-y-4 text-xs">
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Study Schedule & Timing Weight</span>
                <span className="font-mono text-brand-600 font-bold">{weights.studySchedule}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={weights.studySchedule}
                onChange={(e) => setWeights({ ...weights, studySchedule: Number(e.target.value) })}
                className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer accent-brand-600"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Sleep Routine & Lights-off Weight</span>
                <span className="font-mono text-brand-600 font-bold">{weights.sleepSchedule}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={weights.sleepSchedule}
                onChange={(e) => setWeights({ ...weights, sleepSchedule: Number(e.target.value) })}
                className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer accent-brand-600"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Room Quietness / Environment Preference Weight</span>
                <span className="font-mono text-brand-600 font-bold">{weights.roomEnvironment}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={weights.roomEnvironment}
                onChange={(e) => setWeights({ ...weights, roomEnvironment: Number(e.target.value) })}
                className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer accent-brand-600"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Cleanliness & Tidiness Expectations Weight</span>
                <span className="font-mono text-brand-600 font-bold">{weights.cleanliness}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={weights.cleanliness}
                onChange={(e) => setWeights({ ...weights, cleanliness: Number(e.target.value) })}
                className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer accent-brand-600"
              />
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">General Room Sharing & Social Habits Weight</span>
                <span className="font-mono text-brand-600 font-bold">{weights.routineHabits}%</span>
              </div>
              <input
                type="range"
                min="5"
                max="50"
                value={weights.routineHabits}
                onChange={(e) => setWeights({ ...weights, routineHabits: Number(e.target.value) })}
                className="w-full h-2 bg-slate-100 rounded-lg cursor-pointer accent-brand-600"
              />
            </div>
          </div>
        </div>

        {/* Institutional Reservation Quotas */}
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                <Percent className="w-4 h-4 text-emerald-600" />
                <span>Institutional Quota Distribution (% of Capacity)</span>
              </h3>
              <p className="text-xs text-slate-500">
                Statutory reservation percentages approved by University Executive Council
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs">
            <div>
              <label className="block font-bold text-slate-700 mb-1">Open Merit / General (%)</label>
              <input
                type="number"
                step="0.5"
                value={quotas.generalPercent}
                onChange={(e) => setQuotas({ ...quotas, generalPercent: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">OBC-NCL Quota (%)</label>
              <input
                type="number"
                step="0.5"
                value={quotas.obcPercent}
                onChange={(e) => setQuotas({ ...quotas, obcPercent: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">SC Quota (%)</label>
              <input
                type="number"
                step="0.5"
                value={quotas.scPercent}
                onChange={(e) => setQuotas({ ...quotas, scPercent: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">ST Quota (%)</label>
              <input
                type="number"
                step="0.5"
                value={quotas.stPercent}
                onChange={(e) => setQuotas({ ...quotas, stPercent: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">EWS Quota (%)</label>
              <input
                type="number"
                step="0.5"
                value={quotas.ewsPercent}
                onChange={(e) => setQuotas({ ...quotas, ewsPercent: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono font-bold"
              />
            </div>

            <div>
              <label className="block font-bold text-slate-700 mb-1">PWD Horizontal Quota (%)</label>
              <input
                type="number"
                step="0.5"
                value={quotas.pwdHorizontalPercent}
                onChange={(e) => setQuotas({ ...quotas, pwdHorizontalPercent: Number(e.target.value) })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-mono font-bold"
              />
            </div>
          </div>
        </div>

        {/* Save button */}
        <div className="flex items-center justify-between pt-2">
          {saved ? (
            <span className="text-xs font-bold text-emerald-600 flex items-center gap-1">
              ✓ Configuration changes updated in prototype storage
            </span>
          ) : <span />}

          <button
            type="submit"
            className="px-6 py-2.5 bg-brand-600 hover:bg-brand-700 text-white font-bold text-xs rounded-lg shadow-sm flex items-center gap-1.5 transition-colors"
          >
            <Save className="w-4 h-4" />
            <span>Save Configuration</span>
          </button>
        </div>
      </form>
    </div>
  );
};
