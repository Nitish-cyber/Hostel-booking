export const INITIAL_NOTIFICATIONS = [
  {
    id: 'NOTIF-01',
    role: 'Student',
    targetUserId: 'STU-2026-001',
    title: 'Draft Allocation Prepared',
    message: 'Your hostel application has been verified and a draft allocation in Ganga Hostel (GH-01), Room A-204 is under Warden review.',
    category: 'Allocation',
    timestamp: '15 Aug 2026, 11:30 AM',
    isRead: false,
    link: '/student/allocation',
    severity: 'info'
  },
  {
    id: 'NOTIF-02',
    role: 'Student',
    targetUserId: 'STU-2026-001',
    title: 'Eligibility Verification Passed',
    message: 'Institutional verification completed. All 6 mandatory policy criteria passed successfully.',
    category: 'Eligibility',
    timestamp: '13 Aug 2026, 04:15 PM',
    isRead: true,
    link: '/student/application/status',
    severity: 'success'
  },
  {
    id: 'NOTIF-03',
    role: 'Warden',
    targetUserId: null,
    title: '12 Allocation Cases Require Attention',
    message: 'Review priority queue: 4 low-compatibility flags, 2 medical accommodation requests, and 6 pending manual approvals.',
    category: 'Review',
    timestamp: '16 Aug 2026, 09:00 AM',
    isRead: false,
    link: '/allocation/review',
    severity: 'warning'
  },
  {
    id: 'NOTIF-04',
    role: 'Hostel Administrator',
    targetUserId: null,
    title: 'Brahmaputra Hostel (BH-02) Nearing Capacity',
    message: 'BH-02 occupancy has crossed 95.3%. Only 29 beds remaining across Blocks A, B, and C.',
    category: 'Inventory',
    timestamp: '16 Aug 2026, 10:45 AM',
    isRead: false,
    link: '/hostels/BH-02',
    severity: 'warning'
  },
  {
    id: 'NOTIF-05',
    role: 'Dean / Student Welfare',
    targetUserId: null,
    title: 'Draft Allocation Cycle Completion at 86.4%',
    message: '2,034 of 2,212 eligible applicants drafted. 63 warden overrides recorded with authorized notes.',
    category: 'Governance',
    timestamp: '16 Aug 2026, 12:00 PM',
    isRead: false,
    link: '/dashboard',
    severity: 'info'
  },
  {
    id: 'NOTIF-06',
    role: 'Chief Warden',
    targetUserId: null,
    title: 'Publication Readiness Checklist Ready',
    message: 'Warden reviews completed for 5 out of 8 hostels. Ready to initiate pre-publication checks.',
    category: 'Publication',
    timestamp: '16 Aug 2026, 02:20 PM',
    isRead: true,
    link: '/allocation/published',
    severity: 'info'
  }
];

export const INITIAL_ANNOUNCEMENTS = [
  {
    id: 'ANN-01',
    title: 'Hostel Allocation Cycle 2026–27 Schedule & Guidelines',
    date: '10 Aug 2026',
    author: 'Office of Dean (Student Welfare)',
    content: 'All undergraduate and postgraduate students are requested to complete preference submissions by 14th August. Draft allocation review begins on 15th August.',
    pinned: true,
    tag: 'Important'
  },
  {
    id: 'ANN-02',
    title: 'Room Reporting & Physical Verification Protocol',
    date: '12 Aug 2026',
    author: 'Chief Warden Council',
    content: 'Following publication of final allocation, students must report with original identity documents and the official allocation letter within 7 working days.',
    pinned: false,
    tag: 'Procedure'
  },
  {
    id: 'ANN-03',
    title: 'Medical Accommodation & Ground Floor Requests',
    date: '08 Aug 2026',
    author: 'Health Center & Hostel Administration',
    content: 'Students requiring ground floor or special accessible rooms must submit medical documentation before draft generation completes.',
    pinned: false,
    tag: 'Policy'
  }
];
