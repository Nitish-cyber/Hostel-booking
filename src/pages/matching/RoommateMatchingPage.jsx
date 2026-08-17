import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { CompatibilityScore } from '../../components/matching/CompatibilityScore';
import { CompatibilityRadar } from '../../components/matching/CompatibilityRadar';
import { RoommatePairCard } from '../../components/matching/RoommatePairCard';
import { LifestyleComparison } from '../../components/matching/LifestyleComparison';
import { Tabs } from '../../components/common/Tabs';
import {
  HeartHandshake,
  Users,
  ShieldCheck,
  AlertTriangle,
  Sparkles,
  Info,
  CheckCircle2,
  Sliders
} from 'lucide-react';

export const RoommateMatchingPage = () => {
  const { matchPairs, students } = useApp();
  const [activeTab, setActiveTab] = useState('All');
  const [selectedPair, setSelectedPair] = useState(matchPairs[0]);

  const studentA = students.find(s => s.id === selectedPair?.student1?.id) || students[0];
  const studentB = students.find(s => s.id === selectedPair?.student2?.id) || students[1];

  const highMatches = matchPairs.filter(p => p.compatibilityScore >= 75);
  const reviewExceptions = matchPairs.filter(p => p.compatibilityScore < 65);

  const tabs = [
    { id: 'All', label: 'All Match Pairs', count: matchPairs.length },
    { id: 'High', label: 'Recommended Matches', count: highMatches.length },
    { id: 'Exceptions', label: 'Low Compatibility Flags', count: reviewExceptions.length }
  ];

  const displayedPairs = activeTab === 'High'
    ? highMatches
    : activeTab === 'Exceptions'
    ? reviewExceptions
    : matchPairs;

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Roommate Lifestyle Compatibility Analysis"
        subtitle="Decision-support scoring engine evaluating non-sensitive daily academic and living habits"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-purple-50 text-purple-700 border border-purple-200">5-Dimensional Model Active</span>}
        breadcrumbs={['Matching Engine', 'Compatibility Overview']}
      />

      {/* Institutional Disclaimer Panel (Mandatory Section 47) */}
      <div className="p-4 rounded-xl bg-blue-50/70 border border-blue-200 text-blue-950 flex items-start gap-3 text-xs">
        <Info className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="font-bold text-sm">Roommate Compatibility Disclaimer & Ethics</h4>
          <p className="text-blue-800 mt-0.5 leading-relaxed">
            Compatibility is a support mechanism for roommate matching. It does not represent a judgement about personality or suitability. Final allocation remains subject to institutional policy and authorized human review.
          </p>
        </div>
      </div>

      {/* KPI Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Analyzed Pairs</span>
          <span className="text-2xl font-bold text-slate-900 font-sans">{matchPairs.length}</span>
          <span className="text-[10px] text-slate-500 block mt-0.5">Dual & triple suites</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Avg Compatibility</span>
          <span className="text-2xl font-bold text-purple-700 font-sans">87.4%</span>
          <span className="text-[10px] text-purple-600 font-semibold block mt-0.5">High Harmony</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Recommended</span>
          <span className="text-2xl font-bold text-emerald-700 font-sans">{highMatches.length}</span>
          <span className="text-[10px] text-emerald-600 font-semibold block mt-0.5">&gt;= 75% Alignment</span>
        </div>

        <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-xs">
          <span className="text-[10px] uppercase font-bold text-slate-400 block">Flagged for Review</span>
          <span className="text-2xl font-bold text-amber-700 font-sans">{reviewExceptions.length}</span>
          <span className="text-[10px] text-amber-600 font-semibold block mt-0.5">&lt; 65% Schedule clash</span>
        </div>
      </div>

      {/* Tabs */}
      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      {/* Main 2-Column Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Ranked Pairs Catalog */}
        <div className="lg:col-span-5 space-y-4">
          <h3 className="text-sm font-bold text-slate-900">
            Roommate Match Candidates ({displayedPairs.length})
          </h3>

          <div className="space-y-3">
            {displayedPairs.map((pair) => (
              <div
                key={pair.id}
                onClick={() => setSelectedPair(pair)}
                className={`cursor-pointer transition-all ${
                  selectedPair?.id === pair.id ? 'ring-2 ring-brand-500 rounded-xl' : ''
                }`}
              >
                <RoommatePairCard pair={pair} />
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Deep Multidimensional Radar & Parameter Comparison */}
        <div className="lg:col-span-7 space-y-6">
          {selectedPair && (
            <>
              {/* Radar Chart */}
              <CompatibilityRadar
                breakdown={[
                  { subject: 'Study Schedule', score: selectedPair.breakdown?.study || 90, fullMark: 100 },
                  { subject: 'Sleep Routine', score: selectedPair.breakdown?.sleep || 82, fullMark: 100 },
                  { subject: 'Room Environment', score: selectedPair.breakdown?.env || 88, fullMark: 100 },
                  { subject: 'Cleanliness', score: selectedPair.breakdown?.clean || 86, fullMark: 100 },
                  { subject: 'Social Habits', score: selectedPair.breakdown?.social || 90, fullMark: 100 }
                ]}
                studentAName={selectedPair.student1.name}
                studentBName={selectedPair.student2.name}
              />

              {/* Side-by-side Survey Comparison */}
              <LifestyleComparison
                studentA={studentA}
                studentB={studentB}
              />

              {/* Explanation Note */}
              <div className="p-4 bg-white rounded-xl border border-slate-200 shadow-card space-y-2 text-xs">
                <h4 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
                  Why these roommates were paired
                </h4>
                <p className="text-slate-700 leading-relaxed italic bg-slate-50 p-3 rounded-lg border border-slate-200">
                  {selectedPair.compatibilityScore >= 65
                    ? `"Both students share harmonious evening study blocks and high mutual expectations for room cleanliness in ${selectedPair.roomProposed}."`
                    : `"Low compatibility flagged (${selectedPair.compatibilityScore}%). One student operates as a 5 AM early riser while the other is a late night programmer until 3 AM. Alternative placement advised."`}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
