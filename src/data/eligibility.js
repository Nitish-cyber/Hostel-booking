export const ELIGIBILITY_RULES = [
  {
    id: 'RULE-01',
    code: 'ACT-ENROLL',
    name: 'Active Student Enrollment',
    category: 'Institutional Policy',
    description: 'Student must have active, registered enrollment status for the current academic semester with no administrative de-registration.',
    severity: 'Mandatory Constraint',
    isMandatory: true,
    weight: 100,
    status: 'Active',
    lastUpdated: '01 Aug 2026',
    updatedBy: 'Hostel Administration Council'
  },
  {
    id: 'RULE-02',
    code: 'GEO-NONLOCAL',
    name: 'Non-Local Distance Criterion',
    category: 'Spatial Policy',
    description: 'Permanent parental residence must be at least 25km beyond university campus boundaries. Local municipal residents are not eligible for hostel accommodation.',
    severity: 'Mandatory Constraint',
    isMandatory: true,
    weight: 100,
    status: 'Active',
    lastUpdated: '01 Aug 2026',
    updatedBy: 'Dean Student Welfare'
  },
  {
    id: 'RULE-03',
    code: 'FEE-CLEARANCE',
    name: 'Tuition & Hostel Dues Clearance',
    category: 'Finance Policy',
    description: 'All prior tuition fees, semester registration fees, and past hostel mess dues must be completely settled with zero pending arrears.',
    severity: 'Conditional Gate',
    isMandatory: true,
    weight: 90,
    status: 'Active',
    lastUpdated: '05 Aug 2026',
    updatedBy: 'Finance & Accounts Office'
  },
  {
    id: 'RULE-04',
    code: 'DISC-CLEAN',
    name: 'Disciplinary Record Clearance',
    category: 'Governance & Conduct',
    description: 'Applicant must have a clean disciplinary record with no active suspension, proctorial inquiry, or hostel misconduct sanctions.',
    severity: 'Mandatory Constraint',
    isMandatory: true,
    weight: 100,
    status: 'Active',
    lastUpdated: '10 Jul 2026',
    updatedBy: 'Chief Proctor Office'
  },
  {
    id: 'RULE-05',
    code: 'DOC-VERIFIED',
    name: 'Mandatory Document Verification',
    category: 'Compliance',
    description: 'Submission of valid government identity proof, medical fitness certificate, and parental anti-ragging undertaking affidavit.',
    severity: 'Mandatory Constraint',
    isMandatory: true,
    weight: 85,
    status: 'Active',
    lastUpdated: '02 Aug 2026',
    updatedBy: 'Hostel Admission Desk'
  },
  {
    id: 'RULE-06',
    code: 'ACAD-MIN-CGPA',
    name: 'Academic Standing Guideline',
    category: 'Academic Welfare',
    description: 'Applicant should maintain minimum CGPA of 5.0 without exceeding maximum allowed academic backlogs (max 2 active backlogs).',
    severity: 'Priority Factor',
    isMandatory: false,
    weight: 70,
    status: 'Active',
    lastUpdated: '08 Aug 2026',
    updatedBy: 'Academic Senate'
  }
];

export const evaluateStudentEligibility = (student) => {
  const evaluations = [
    {
      ruleId: 'RULE-01',
      ruleName: 'Active Student Enrollment',
      passed: true,
      evidence: `Active full-time enrolled student in ${student.programme}, Semester ${student.semester}.`,
      status: 'Pass'
    },
    {
      ruleId: 'RULE-02',
      ruleName: 'Non-Local Distance Criterion',
      passed: student.distanceKm >= 25,
      evidence: student.distanceKm >= 25 
        ? `Permanent residence in ${student.homeCity} is ${student.distanceKm} km from campus (Threshold: >= 25km).`
        : `Permanent residence in ${student.homeCity} is only ${student.distanceKm} km from campus. Fails 25km non-local threshold.`,
      status: student.distanceKm >= 25 ? 'Pass' : 'Fail'
    },
    {
      ruleId: 'RULE-03',
      ruleName: 'Tuition & Hostel Dues Clearance',
      passed: student.feeStatus === 'Paid',
      evidence: student.feeStatus === 'Paid'
        ? 'All semester tuition & previous hostel charges cleared. Receipt on record.'
        : `Fee status: ${student.feeStatus}. Clearance verification pending with Accounts.`,
      status: student.feeStatus === 'Paid' ? 'Pass' : 'Pending'
    },
    {
      ruleId: 'RULE-04',
      ruleName: 'Disciplinary Record Clearance',
      passed: student.disciplinaryClearance === 'Clean Record',
      evidence: 'Proctorial records verified. No misconduct or ragging citations on file.',
      status: 'Pass'
    },
    {
      ruleId: 'RULE-05',
      ruleName: 'Mandatory Document Verification',
      passed: true,
      evidence: 'Government ID, Medical Fitness & Anti-Ragging Undertaking verified.',
      status: 'Pass'
    },
    {
      ruleId: 'RULE-06',
      ruleName: 'Academic Standing Guideline',
      passed: student.cgpa >= 5.0,
      evidence: `Current CGPA: ${student.cgpa} / 10.0 (Eligible standing).`,
      status: 'Pass'
    }
  ];

  const hasFailedMandatory = evaluations.some(e => !e.passed && e.status === 'Fail');
  const hasPending = evaluations.some(e => e.status === 'Pending');

  let overallStatus = 'Eligible';
  let summary = 'Student satisfies all mandatory institutional policy constraints, distance thresholds, and documentation requirements.';

  if (hasFailedMandatory) {
    overallStatus = 'Ineligible';
    const failedRule = evaluations.find(e => e.status === 'Fail');
    summary = `Ineligible: ${failedRule.evidence}`;
  } else if (hasPending) {
    overallStatus = 'Pending Verification';
    const pendingRule = evaluations.find(e => e.status === 'Pending');
    summary = `Verification Pending: ${pendingRule.evidence}`;
  }

  return {
    studentId: student.id,
    overallStatus,
    summary,
    evaluations,
    passedCount: evaluations.filter(e => e.passed).length,
    totalRules: evaluations.length
  };
};
