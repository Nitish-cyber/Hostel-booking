import React, { useState, useEffect } from 'react';
import { Modal } from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { Play, CheckCircle2, Shield, Users, Bed, Sparkles, Sliders, ArrowRight } from 'lucide-react';

const SIMULATION_STEPS = [
  { id: 1, label: 'Validating applicants against institutional eligibility policies...' },
  { id: 2, label: 'Checking available hostel capacity and room configurations...' },
  { id: 3, label: 'Applying category reservations & institutional priority rules...' },
  { id: 4, label: 'Processing ranked student hostel & floor preferences...' },
  { id: 5, label: 'Evaluating 5-dimensional roommate lifestyle compatibility...' },
  { id: 6, label: 'Resolving spatial capacity bottlenecks & detecting conflicts...' },
  { id: 7, label: 'Generating draft allocation & routing to Warden Review Queue...' }
];

export const GenerationSimulationModal = ({ isOpen, onClose, onComplete }) => {
  const { metrics, generateDraftAllocations } = useApp();

  const [stepIndex, setStepIndex] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const startSimulation = () => {
    setIsRunning(true);
    setStepIndex(0);
  };

  useEffect(() => {
    if (isRunning && stepIndex >= 0 && stepIndex < SIMULATION_STEPS.length) {
      const timer = setTimeout(() => {
        setStepIndex((prev) => prev + 1);
      }, 550);
      return () => clearTimeout(timer);
    } else if (isRunning && stepIndex >= SIMULATION_STEPS.length) {
      generateDraftAllocations();
      setIsRunning(false);
      setIsFinished(true);
    }
  }, [isRunning, stepIndex]);

  const handleClose = () => {
    setIsRunning(false);
    setStepIndex(-1);
    setIsFinished(false);
    onClose();
    if (isFinished && onComplete) {
      onComplete();
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Draft Allocation Engine"
      subtitle="Policy-Aware Multi-Constraint Optimization Simulation"
      maxWidth="max-w-2xl"
      footer={
        <div className="w-full flex items-center justify-between">
          <button
            onClick={handleClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg"
          >
            {isFinished ? 'Close' : 'Cancel'}
          </button>

          {!isFinished ? (
            <button
              onClick={startSimulation}
              disabled={isRunning}
              className="px-5 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 disabled:opacity-60 rounded-lg flex items-center gap-2 shadow-sm"
            >
              {isRunning ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Processing Constraints...</span>
                </>
              ) : (
                <>
                  <Play className="w-4 h-4 fill-white" />
                  <span>Generate Draft Allocation</span>
                </>
              )}
            </button>
          ) : (
            <button
              onClick={handleClose}
              className="px-5 py-2 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg flex items-center gap-2 shadow-sm"
            >
              <span>View Generated Draft Allocation</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      }
    >
      <div className="space-y-5 text-xs">
        {!isFinished && stepIndex === -1 && (
          <div className="space-y-4">
            <p className="text-slate-600 leading-relaxed">
              The allocation engine executes an explainable multi-phase constraint evaluation. It enforces mandatory institutional rules first, satisfies ranked student preferences, maximizes roommate lifestyle compatibility, and creates a draft for authorized Warden review.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Eligible Applicants</span>
                <span className="text-base font-bold text-slate-900">{metrics.eligibleStudents || 2212}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Available Bed Slots</span>
                <span className="text-base font-bold text-emerald-700">{metrics.totalAvailable || 718}</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Active Hostels</span>
                <span className="text-base font-bold text-slate-900">8 Hostels (12 Wings)</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Policy Rules</span>
                <span className="text-base font-bold text-brand-700">6 Senate Rules Active</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Compatibility Weights</span>
                <span className="text-base font-bold text-purple-700">5-Factor Radar</span>
              </div>
              <div className="p-3 bg-slate-50 rounded-lg border border-slate-200">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Final Decision</span>
                <span className="text-base font-bold text-amber-700">Human Warden Review</span>
              </div>
            </div>
          </div>
        )}

        {isRunning && (
          <div className="space-y-4 py-3">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-700">
                <span>Optimization Progress</span>
                <span className="font-mono font-bold text-brand-600">
                  {Math.round((stepIndex / SIMULATION_STEPS.length) * 100)}%
                </span>
              </div>
              <div className="w-full h-2.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-brand-600 rounded-full transition-all duration-300"
                  style={{ width: `${(stepIndex / SIMULATION_STEPS.length) * 100}%` }}
                />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              {SIMULATION_STEPS.map((step, idx) => {
                const isPassed = stepIndex > idx;
                const isCurrent = stepIndex === idx;

                return (
                  <div
                    key={step.id}
                    className={`flex items-center gap-3 p-2.5 rounded-lg transition-all ${
                      isCurrent
                        ? 'bg-brand-50 border border-brand-200 text-brand-900 font-semibold'
                        : isPassed
                        ? 'text-emerald-800 bg-emerald-50/50'
                        : 'text-slate-400'
                    }`}
                  >
                    {isPassed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                    ) : isCurrent ? (
                      <div className="h-4 w-4 animate-spin rounded-full border-2 border-brand-600 border-t-transparent flex-shrink-0" />
                    ) : (
                      <div className="h-4 w-4 rounded-full border border-slate-300 flex-shrink-0" />
                    )}
                    <span className="text-xs">{step.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {isFinished && (
          <div className="space-y-4 py-2">
            <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-950 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="font-bold text-sm">Draft Allocation Successfully Generated</h4>
                <p className="text-xs text-emerald-800 mt-0.5">
                  Algorithm completed constraint solving. All allocations are placed into the Warden Review Queue for human oversight and verification.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Total Applicants</span>
                <span className="text-xl font-bold text-slate-900 font-sans">2,450</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Eligible</span>
                <span className="text-xl font-bold text-emerald-600 font-sans">2,212</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Draft Allocated</span>
                <span className="text-xl font-bold text-brand-600 font-sans">2,034</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Waiting List</span>
                <span className="text-xl font-bold text-amber-600 font-sans">178</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">Requires Attention</span>
                <span className="text-xl font-bold text-rose-600 font-sans">63</span>
              </div>
              <div className="p-3 bg-white rounded-lg border border-slate-200 text-center">
                <span className="text-[10px] uppercase font-bold text-slate-400 block">1st Pref Fulfilled</span>
                <span className="text-xl font-bold text-slate-900 font-sans">82.0%</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  );
};
