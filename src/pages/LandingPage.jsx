import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, HeartHandshake, UserCheck, ArrowRight, Building2, CheckCircle2, FileText, Lock, Sparkles, Scale, History, BarChart3 } from 'lucide-react';

export const LandingPage = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans flex flex-col selection:bg-brand-600 selection:text-white">
      {/* Top Navigation */}
      <header className="h-16 bg-white/90 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 px-6 lg:px-12 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-brand-600 flex items-center justify-center text-white shadow-md font-bold">
            <Building2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-950 leading-tight">
              Smart Hostel Allocation
            </h1>
            <p className="text-[11px] text-slate-500 font-medium">
              Institutional Roommate Matching System • Project P03
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <Link
            to="/presentation"
            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-bold text-amber-900 bg-amber-50 border border-amber-300 hover:bg-amber-100 transition-colors"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-600" />
            <span>Executive Walkthrough</span>
          </Link>

          <Link
            to="/login"
            className="px-4 py-2 rounded-lg text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-sm transition-all flex items-center gap-1.5"
          >
            <span>Demo Role Access</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative px-6 lg:px-12 py-16 lg:py-24 max-w-6xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-200 text-brand-700 text-xs font-semibold mb-6">
          <Scale className="w-3.5 h-3.5" />
          <span>Transparent Allocation • Better Matching • Stronger Governance</span>
        </div>

        <h2 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-950 text-balance leading-tight">
          Smart Hostel Allocation & Roommate Matching
        </h2>

        <p className="mt-6 text-base sm:text-lg text-slate-600 max-w-3xl mx-auto leading-relaxed text-balance">
          A policy-driven hostel allocation platform that combines institutional rules, student preferences, and lifestyle compatibility analysis while keeping final decisions under authorized human review.
        </p>

        {/* CTA buttons */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/login"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-bold text-white bg-brand-600 hover:bg-brand-700 shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2"
          >
            <span>Explore Interactive Demo</span>
            <ArrowRight className="w-4 h-4" />
          </Link>

          <Link
            to="/presentation"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl text-sm font-bold text-slate-800 bg-white hover:bg-slate-50 border border-slate-300 shadow-sm transition-all flex items-center justify-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span>Authority Presentation Mode</span>
          </Link>
        </div>

        {/* 3 Core Pillars */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
          {/* Pillar 1: Validate */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-card hover:shadow-card-hover transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 flex items-center justify-center mb-4">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">1. Validate</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Check eligibility against approved hostel policies. Enforces distance criteria, fee clearance, and mandatory institutional Senate constraints before allocation.
            </p>
          </div>

          {/* Pillar 2: Match */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-card hover:shadow-card-hover transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-600 border border-purple-200 flex items-center justify-center mb-4">
              <HeartHandshake className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">2. Match</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Consider student preferences and defined non-sensitive compatibility factors like study hours, sleep schedule, and room quietness to optimize harmonious co-living.
            </p>
          </div>

          {/* Pillar 3: Review */}
          <div className="p-6 rounded-2xl bg-white border border-slate-200 shadow-card hover:shadow-card-hover transition-all">
            <div className="w-12 h-12 rounded-xl bg-brand-50 text-brand-600 border border-brand-200 flex items-center justify-center mb-4">
              <UserCheck className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-slate-900">3. Review</h3>
            <p className="text-xs text-slate-600 mt-2 leading-relaxed">
              Keep final allocation under authorized human approval. Wardens review proposed draft recommendations and record mandatory documented reasons for any overrides.
            </p>
          </div>
        </div>
      </section>

      {/* Institutional Workflow Steps */}
      <section className="bg-white border-y border-slate-200 py-16 px-6 lg:px-12">
        <div className="max-w-6xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-wider text-brand-600">
              End-to-End Workflow
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 mt-1">
              From Student Application to Auditable Publication
            </h3>
            <p className="text-xs text-slate-500 mt-2">
              Replacing fragmented spreadsheets with a transparent, policy-driven decision support system.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3 text-center text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-brand-600 text-white font-bold inline-flex items-center justify-center text-xs mb-2">1</span>
              <h4 className="font-bold text-slate-900">APPLY</h4>
              <p className="text-[11px] text-slate-500 mt-1">Student submits preferences & survey</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-emerald-600 text-white font-bold inline-flex items-center justify-center text-xs mb-2">2</span>
              <h4 className="font-bold text-slate-900">VALIDATE</h4>
              <p className="text-[11px] text-slate-500 mt-1">System checks Senate policies</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-purple-600 text-white font-bold inline-flex items-center justify-center text-xs mb-2">3</span>
              <h4 className="font-bold text-slate-900">MATCH</h4>
              <p className="text-[11px] text-slate-500 mt-1">Evaluates lifestyle compatibility</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold inline-flex items-center justify-center text-xs mb-2">4</span>
              <h4 className="font-bold text-slate-900">DRAFT</h4>
              <p className="text-[11px] text-slate-500 mt-1">Optimizes bed allocation draft</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-amber-600 text-white font-bold inline-flex items-center justify-center text-xs mb-2">5</span>
              <h4 className="font-bold text-slate-900">REVIEW</h4>
              <p className="text-[11px] text-slate-500 mt-1">Warden reviews & approves</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <span className="w-6 h-6 rounded-full bg-slate-900 text-white font-bold inline-flex items-center justify-center text-xs mb-2">6</span>
              <h4 className="font-bold text-slate-900">PUBLISH</h4>
              <p className="text-[11px] text-slate-500 mt-1">Generates letters & audit log</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-auto bg-navy-950 text-slate-400 py-8 px-6 text-center text-xs border-t border-navy-900">
        <p className="text-slate-200 font-semibold text-sm">Smart Hostel Allocation & Roommate Matching System</p>
        <p className="mt-1 text-slate-400">Institutional Decision Support Platform • Project P03 Prototype</p>
      </footer>
    </div>
  );
};
