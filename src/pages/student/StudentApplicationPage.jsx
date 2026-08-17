import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { PreferenceRanker } from '../../components/student/PreferenceRanker';
import { EligibilityChecklist } from '../../components/eligibility/EligibilityChecklist';
import { StatusBadge } from '../../components/common/StatusBadge';
import {
  User,
  GraduationCap,
  ShieldCheck,
  Building2,
  Bed,
  HeartHandshake,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Save,
  Send,
  Sparkles
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const StudentApplicationPage = () => {
  const { hostels, students, submitStudentApplication } = useApp();
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const student = students.find(s => s.id === 'STU-2026-001' || s.name === currentUser.name) || students[0];

  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Step 1
    name: student.name || 'Rahul Sharma',
    regNo: student.regNo || '2024CS0142',
    gender: student.gender || 'Male',
    email: student.email || 'rahul.sharma@university.edu',
    phone: student.phone || '+91 98765 11001',
    homeCity: student.homeCity || 'Jaipur, Rajasthan',
    distanceKm: student.distanceKm || 285,

    // Step 2
    programme: student.programme || 'B.Tech Computer Science & Engineering',
    semester: student.semester || 4,
    academicYear: student.academicYear || '2nd Year',
    category: student.category || 'General',
    cgpa: student.cgpa || 8.92,

    // Step 3
    feeStatus: student.feeStatus || 'Paid',
    disciplinaryClearance: student.disciplinaryClearance || 'Clean Record',
    medicalConsiderations: student.medicalConsiderations || 'None',

    // Step 4
    hostelPreferences: ['GH-01', 'BH-02', 'GH-07', 'NH-05'],

    // Step 5
    preferredRoomType: 'Triple Sharing',
    preferredFloor: 'Mid Floors (2nd-3rd)',
    preferredBlock: 'Block A / Block B',

    // Step 6 (Lifestyle compatibility)
    studySchedule: 'Late Night (11 PM - 3 AM)',
    sleepSchedule: '1:00 AM – 8:30 AM',
    roomEnvironment: 'Quiet & Focused',
    cleanliness: 'High / Organized',
    routine: 'Night Owl / Evening Productivity',
    sharingHabit: 'Comfortable with collaborative sharing'
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const steps = [
    { num: 1, title: 'Personal Info', icon: User },
    { num: 2, title: 'Academic Info', icon: GraduationCap },
    { num: 3, title: 'Eligibility Policy', icon: ShieldCheck },
    { num: 4, title: 'Hostel Preferences', icon: Building2 },
    { num: 5, title: 'Room Specs', icon: Bed },
    { num: 6, title: 'Compatibility Survey', icon: HeartHandshake },
    { num: 7, title: 'Review & Submit', icon: CheckCircle2 },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      submitStudentApplication(student.id, {
        lifestyle: {
          studySchedule: formData.studySchedule,
          sleepSchedule: formData.sleepSchedule,
          roomEnvironment: formData.roomEnvironment,
          cleanliness: formData.cleanliness,
          routine: formData.routine,
          sharingHabit: formData.sharingHabit
        },
        preferences: {
          hostels: formData.hostelPreferences,
          roomTypes: [formData.preferredRoomType],
          floorPreference: formData.preferredFloor,
          blockPreference: formData.preferredBlock
        }
      });
      setIsSubmitting(false);
      navigate('/student/application/status');
    }, 600);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      <SectionHeader
        title="Hostel Allocation Application"
        subtitle="Academic Year 2026–27 • Complete all 7 steps for transparent allocation review"
        badge={<span className="text-xs font-bold px-2.5 py-1 rounded bg-brand-50 text-brand-700 border border-brand-200">Step {currentStep} of 7</span>}
        breadcrumbs={['Student Portal', 'Hostel Application']}
      />

      {/* Stepper Header */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card overflow-x-auto">
        <div className="flex items-center justify-between min-w-[600px] gap-2">
          {steps.map((step) => {
            const isCompleted = currentStep > step.num;
            const isCurrent = currentStep === step.num;

            return (
              <button
                key={step.num}
                type="button"
                onClick={() => setCurrentStep(step.num)}
                className={`flex-1 flex flex-col items-center text-center group cursor-pointer transition-all ${
                  isCurrent
                    ? 'text-brand-600 font-bold'
                    : isCompleted
                    ? 'text-emerald-700'
                    : 'text-slate-400'
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition-all ${
                    isCurrent
                      ? 'bg-brand-600 text-white shadow-xs ring-4 ring-brand-100'
                      : isCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {isCompleted ? '✓' : step.num}
                </div>
                <span className="text-[11px] truncate max-w-[80px]">{step.title}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Step Form Body */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card">
        {/* Step 1: Personal Info */}
        {currentStep === 1 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 1: Personal & Contact Details
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Full Student Name</label>
                <input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Registration / Roll Number</label>
                <input
                  type="text"
                  value={formData.regNo}
                  readOnly
                  className="w-full bg-slate-100 border border-slate-200 rounded-lg p-2.5 font-mono text-slate-600 font-bold"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Official University Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Contact Phone Number</label>
                <input
                  type="text"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Permanent Hometown & State</label>
                <input
                  type="text"
                  value={formData.homeCity}
                  onChange={(e) => setFormData({ ...formData, homeCity: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                />
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Distance from Campus (km)</label>
                <input
                  type="number"
                  value={formData.distanceKm}
                  onChange={(e) => setFormData({ ...formData, distanceKm: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium font-mono"
                />
                <span className="text-[10px] text-slate-500 mt-1 block">
                  Mandatory threshold for hostel eligibility: &gt;= 25 km
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Step 2: Academic Info */}
        {currentStep === 2 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 2: Academic Program Information
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Degree Programme</label>
                <select
                  value={formData.programme}
                  onChange={(e) => setFormData({ ...formData, programme: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>B.Tech Computer Science & Engineering</option>
                  <option>B.Tech Electronics & Communication</option>
                  <option>B.Tech Mechanical Engineering</option>
                  <option>B.Tech Civil Engineering</option>
                  <option>M.Tech Artificial Intelligence</option>
                  <option>MBA (Master of Business Administration)</option>
                  <option>Ph.D Research Scholar</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Current Academic Semester</label>
                <select
                  value={formData.semester}
                  onChange={(e) => setFormData({ ...formData, semester: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option value={1}>Semester 1 (Freshman)</option>
                  <option value={2}>Semester 2</option>
                  <option value={3}>Semester 3</option>
                  <option value={4}>Semester 4 (2nd Year)</option>
                  <option value={5}>Semester 5</option>
                  <option value={6}>Semester 6 (3rd Year)</option>
                  <option value={7}>Semester 7</option>
                  <option value={8}>Semester 8 (Final Year)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Reservation Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>General</option>
                  <option>OBC-NCL</option>
                  <option>SC</option>
                  <option>ST</option>
                  <option>EWS</option>
                  <option>PWD (Person with Disability)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Cumulative CGPA</label>
                <input
                  type="number"
                  step="0.01"
                  value={formData.cgpa}
                  onChange={(e) => setFormData({ ...formData, cgpa: Number(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium font-mono"
                />
              </div>
            </div>
          </div>
        )}

        {/* Step 3: Eligibility Checklist */}
        {currentStep === 3 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 3: Institutional Policy & Rule Validation
            </h3>
            <p className="text-xs text-slate-600">
              The platform executes instant rule evaluation against approved Senate regulations.
            </p>
            <EligibilityChecklist student={student} />
          </div>
        )}

        {/* Step 4: Ranked Preferences */}
        {currentStep === 4 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 4: Ranked Hostel Preferences
            </h3>
            <PreferenceRanker
              hostels={hostels}
              rankedIds={formData.hostelPreferences}
              onChange={(newRanked) => setFormData({ ...formData, hostelPreferences: newRanked })}
            />
          </div>
        )}

        {/* Step 5: Room Preferences */}
        {currentStep === 5 && (
          <div className="space-y-4">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-2">
              Step 5: Room Configuration & Sharing Preferences
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Room Sharing Preference</label>
                <select
                  value={formData.preferredRoomType}
                  onChange={(e) => setFormData({ ...formData, preferredRoomType: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>Single Room (Scholars & Senior Priority)</option>
                  <option>Double Sharing</option>
                  <option>Triple Sharing</option>
                  <option>4-Bed Sharing</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Floor Level Preference</label>
                <select
                  value={formData.preferredFloor}
                  onChange={(e) => setFormData({ ...formData, preferredFloor: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>Ground Floor (Medical / Accessibility)</option>
                  <option>Mid Floors (2nd-3rd)</option>
                  <option>Top Floor (4th-5th)</option>
                  <option>No Preference</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Preferred Block</label>
                <select
                  value={formData.preferredBlock}
                  onChange={(e) => setFormData({ ...formData, preferredBlock: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>Block A / Block B</option>
                  <option>Block C (Quiet Wing)</option>
                  <option>Any Available Block</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 6: Non-sensitive Compatibility Preferences */}
        {currentStep === 6 && (
          <div className="space-y-4">
            <div className="border-b border-slate-100 pb-2">
              <h3 className="text-sm font-bold text-slate-900">
                Step 6: Roommate Lifestyle Compatibility Survey
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Approved non-sensitive lifestyle factors used solely to support harmonious roommate matching.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">Daily Study Schedule & Hours</label>
                <select
                  value={formData.studySchedule}
                  onChange={(e) => setFormData({ ...formData, studySchedule: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>Early Morning (5 AM - 9 AM)</option>
                  <option>Afternoon & Evening (2 PM - 8 PM)</option>
                  <option>Late Night (11 PM - 3 AM)</option>
                  <option>Flexible / Mixed Routine</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Sleep & Lights-off Routine</label>
                <select
                  value={formData.sleepSchedule}
                  onChange={(e) => setFormData({ ...formData, sleepSchedule: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>Early Sleeper (10:00 PM – 5:30 AM)</option>
                  <option>Standard (11:30 PM – 7:00 AM)</option>
                  <option>1:00 AM – 8:30 AM</option>
                  <option>Late Night Owl (2:30 AM – 9:30 AM)</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Room Environment & Sound Preference</label>
                <select
                  value={formData.roomEnvironment}
                  onChange={(e) => setFormData({ ...formData, roomEnvironment: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>Strictly Quiet & Focused (Silent study room)</option>
                  <option>Moderate Study Zone (Discussion permitted)</option>
                  <option>Relaxed / Interactive Room</option>
                </select>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">Room Cleanliness & Tidiness Expectations</label>
                <select
                  value={formData.cleanliness}
                  onChange={(e) => setFormData({ ...formData, cleanliness: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>High / Organized (Strict daily cleanup)</option>
                  <option>Moderate / Regular cleanup schedule</option>
                  <option>Relaxed</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block font-bold text-slate-700 mb-1">General Room Sharing & Collaboration Ethos</label>
                <select
                  value={formData.sharingHabit}
                  onChange={(e) => setFormData({ ...formData, sharingHabit: e.target.value })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 font-medium"
                >
                  <option>Comfortable with collaborative sharing & group study</option>
                  <option>Independent co-existence with mutual quiet respect</option>
                  <option>Social & interactive room atmosphere</option>
                </select>
              </div>
            </div>
          </div>
        )}

        {/* Step 7: Complete Application Review */}
        {currentStep === 7 && (
          <div className="space-y-5 text-xs">
            <div className="border-b border-slate-100 pb-2">
              <h3 className="text-sm font-bold text-slate-900">
                Step 7: Final Application Verification & Confirmation
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Review your submitted particulars before final lodging into the Allocation Review Queue.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Student Profile
                </span>
                <p className="font-bold text-slate-900">{formData.name} ({formData.regNo})</p>
                <p className="text-slate-600">{formData.programme} • Semester {formData.semester}</p>
                <p className="text-slate-600">Category: {formData.category} • Distance: {formData.distanceKm} km</p>
              </div>

              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block">
                  Preferences & Room Type
                </span>
                <p className="font-bold text-slate-900">1. {formData.hostelPreferences[0]} • {formData.preferredRoomType}</p>
                <p className="text-slate-600">Floor: {formData.preferredFloor} • Block: {formData.preferredBlock}</p>
                <p className="text-slate-600">Routine: {formData.studySchedule}</p>
              </div>
            </div>

            <div className="p-3.5 bg-emerald-50 rounded-xl border border-emerald-200 text-emerald-900 flex items-start gap-2.5">
              <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <h5 className="font-bold">Eligibility & Senate Compliance Verified</h5>
                <p className="text-[11px] text-emerald-800 mt-0.5">
                  Your application fulfills all institutional non-local criteria, disciplinary clearance, and active registration criteria.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Stepper Navigation Buttons */}
        <div className="mt-8 pt-4 border-t border-slate-100 flex items-center justify-between">
          <button
            type="button"
            onClick={() => setCurrentStep((p) => Math.max(1, p - 1))}
            disabled={currentStep === 1}
            className="px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 disabled:opacity-40 disabled:hover:bg-slate-100 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Previous Step</span>
          </button>

          {currentStep < 7 ? (
            <button
              type="button"
              onClick={() => setCurrentStep((p) => Math.min(7, p + 1))}
              className="px-5 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <span>Next Step</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="px-6 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-lg flex items-center gap-2 shadow-sm transition-colors"
            >
              {isSubmitting ? (
                <>
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                  <span>Submitting to Warden Review...</span>
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" />
                  <span>Submit Application</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
