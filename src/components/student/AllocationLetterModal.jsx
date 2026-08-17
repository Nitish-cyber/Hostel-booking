import React from 'react';
import { Modal } from '../common/Modal';
import { Building2, Printer, Download, CheckCircle2, Shield } from 'lucide-react';

export const AllocationLetterModal = ({ allocation, student, isOpen, onClose }) => {
  if (!allocation && !student) return null;

  const currentAlloc = allocation || {
    hostelName: student?.allocatedHostelName || 'Ganga Hostel (GH-01)',
    roomNumber: student?.allocatedRoom || 'A-204',
    bedNumber: student?.allocatedBed || 'Bed 3',
    roomType: 'Triple Sharing',
    allocationBasis: 'Approved under 1st preference and institutional eligibility quota.',
    suggestedDate: '16 Aug 2026'
  };

  const studentData = student || {
    name: allocation?.studentName || 'Rahul Sharma',
    regNo: allocation?.regNo || '2024CS0142',
    programme: allocation?.programme || 'B.Tech Computer Science & Engineering',
    semester: 4,
    category: allocation?.category || 'General',
    academicYear: '2026–27'
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Official Hostel Allocation Letter"
      subtitle="Institutional Authorization Document (Academic Year 2026–27)"
      maxWidth="max-w-3xl"
      footer={
        <div className="w-full flex items-center justify-between no-print">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-200 rounded-lg"
          >
            Close
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg flex items-center gap-1.5 transition-colors"
            >
              <Printer className="w-4 h-4" />
              <span>Print Letter</span>
            </button>

            <button
              onClick={() => {
                alert('Simulated PDF Download: The official letter has been downloaded.');
              }}
              className="px-4 py-2 text-xs font-bold text-white bg-brand-600 hover:bg-brand-700 rounded-lg flex items-center gap-1.5 shadow-sm transition-colors"
            >
              <Download className="w-4 h-4" />
              <span>Download Official PDF</span>
            </button>
          </div>
        </div>
      }
    >
      {/* Official Printable Document Container */}
      <div className="p-8 bg-white border-2 border-slate-300 rounded-xl shadow-xs print:border-none print:p-0 space-y-6 text-slate-900 font-serif">
        {/* University Crest & Letterhead */}
        <div className="text-center border-b-2 border-slate-900 pb-5">
          <div className="w-12 h-12 mx-auto mb-2 rounded-full bg-slate-900 text-white flex items-center justify-center font-sans font-bold">
            <Building2 className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold uppercase tracking-wide text-slate-950 font-serif">
            CENTRAL UNIVERSITY OF TECHNOLOGY & SCIENCES
          </h2>
          <p className="text-xs font-sans text-slate-600 mt-0.5">
            Office of the Chief Warden & Council of Wardens • Directorate of Student Welfare
          </p>
          <p className="text-[11px] font-sans text-slate-500">
            Campus Residential Complex, University Campus • Ref: CUTS/HA/2026-27/ALLOT-8492
          </p>
        </div>

        {/* Title */}
        <div className="text-center font-sans">
          <h3 className="text-base font-bold underline uppercase tracking-wider text-slate-900">
            OFFICIAL HOSTEL ALLOTMENT ORDER (ACADEMIC YEAR 2026–27)
          </h3>
          <p className="text-xs text-slate-500 mt-1">Date of Issue: 16 August 2026</p>
        </div>

        {/* Paragraph */}
        <p className="text-xs text-slate-800 leading-relaxed font-sans">
          In accordance with the approved Institutional Hostel Allocation Policy and upon successful verification of eligibility criteria and lifestyle compatibility factors, the competent authority is pleased to provisionally allot hostel accommodation as per the following particulars:
        </p>

        {/* Student & Allotment Particulars Grid */}
        <div className="grid grid-cols-2 gap-4 font-sans text-xs bg-slate-50 p-4 rounded-xl border border-slate-200">
          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Student Name</span>
            <span className="font-bold text-slate-900 text-sm">{studentData.name}</span>
          </div>

          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Registration Number</span>
            <span className="font-bold text-slate-900 font-mono text-sm">{studentData.regNo}</span>
          </div>

          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Academic Programme</span>
            <span className="font-medium text-slate-800">{studentData.programme}</span>
          </div>

          <div>
            <span className="text-[10px] text-slate-500 font-bold uppercase block">Category / Semester</span>
            <span className="font-medium text-slate-800">{studentData.category} • Semester {studentData.semester || 4}</span>
          </div>

          <div className="col-span-2 pt-2 border-t border-slate-200 grid grid-cols-3 gap-2">
            <div>
              <span className="text-[10px] text-brand-700 font-bold uppercase block">Allotted Hostel</span>
              <span className="font-bold text-slate-900">{currentAlloc.hostelName}</span>
            </div>

            <div>
              <span className="text-[10px] text-brand-700 font-bold uppercase block">Allotted Room</span>
              <span className="font-bold text-slate-900 font-mono">{currentAlloc.roomNumber}</span>
            </div>

            <div>
              <span className="text-[10px] text-brand-700 font-bold uppercase block">Allotted Bed Slot</span>
              <span className="font-bold text-slate-900 font-mono">{currentAlloc.bedNumber} ({currentAlloc.roomType})</span>
            </div>
          </div>
        </div>

        {/* Reporting Guidelines */}
        <div className="space-y-2 font-sans text-xs text-slate-700">
          <h5 className="font-bold text-slate-900 uppercase tracking-wider text-[11px]">
            Reporting & Possession Instructions:
          </h5>
          <ol className="list-decimal pl-4 space-y-1 text-[11px] leading-relaxed text-slate-600">
            <li>Report in person to the Hostel Caretaker / Warden Office with original Identity Card.</li>
            <li>Possession of allotted room and furniture inventory must be taken within 7 calendar days.</li>
            <li>Any unauthorized room swap or subletting shall result in immediate disciplinary cancellation.</li>
            <li>Adherence to University Anti-Ragging regulations and quiet-hours code is mandatory.</li>
          </ol>
        </div>

        {/* Official Signatures */}
        <div className="pt-6 border-t border-slate-200 grid grid-cols-2 gap-8 font-sans text-xs">
          <div className="text-left">
            <div className="h-10 border-b border-dashed border-slate-300 flex items-end">
              <span className="text-xs font-serif italic text-slate-500">Dr. K. Ramanathan</span>
            </div>
            <p className="font-bold text-slate-900 mt-1">Warden, Hostels</p>
            <p className="text-[10px] text-slate-500">Allotment Verification Desk</p>
          </div>

          <div className="text-right">
            <div className="h-10 border-b border-dashed border-slate-300 flex items-end justify-end">
              <span className="text-xs font-serif italic text-slate-500">Prof. S. Sen</span>
            </div>
            <p className="font-bold text-slate-900 mt-1">Chief Warden</p>
            <p className="text-[10px] text-slate-500">Council of Wardens, CUTS</p>
          </div>
        </div>

        {/* Security watermark footer */}
        <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-[10px] font-sans text-slate-400">
          <span>Security QR Hash: 89f4b-2026-CUTS-ALLOC-VERIFIED</span>
          <span>Generated through Smart Hostel Allocation System (P03)</span>
        </div>
      </div>
    </Modal>
  );
};
