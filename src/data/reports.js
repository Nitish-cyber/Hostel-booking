export const REPORTS_DATA = {
  occupancyByHostel: [
    { name: 'Ganga (GH-01)', capacity: 480, occupied: 422, available: 58, rate: 88.0 },
    { name: 'Brahmaputra (BH-02)', capacity: 620, occupied: 591, available: 29, rate: 95.3 },
    { name: 'Yamuna (YH-03)', capacity: 540, occupied: 478, available: 62, rate: 88.5 },
    { name: 'Kaveri (KH-04)', capacity: 420, occupied: 388, available: 32, rate: 92.4 },
    { name: 'Narmada (NH-05)', capacity: 700, occupied: 580, available: 120, rate: 82.8 },
    { name: 'Saraswati (SH-06)', capacity: 360, occupied: 295, available: 65, rate: 81.9 },
    { name: 'Godavari (GH-07)', capacity: 900, occupied: 786, available: 114, rate: 87.3 },
    { name: 'Indus (IH-08)', capacity: 800, occupied: 562, available: 238, rate: 70.2 }
  ],
  applicationsByProgramme: [
    { name: 'B.Tech CSE', applications: 720, eligible: 680, allocated: 640, waitlist: 40 },
    { name: 'B.Tech ECE', applications: 480, eligible: 435, allocated: 400, waitlist: 35 },
    { name: 'B.Tech Mech', applications: 390, eligible: 350, allocated: 325, waitlist: 25 },
    { name: 'B.Tech Civil', applications: 280, eligible: 255, allocated: 235, waitlist: 20 },
    { name: 'M.Tech / Dual', applications: 290, eligible: 262, allocated: 242, waitlist: 20 },
    { name: 'MBA / Management', applications: 180, eligible: 140, allocated: 112, waitlist: 28 },
    { name: 'Ph.D Scholars', applications: 110, eligible: 90, allocated: 80, waitlist: 10 }
  ],
  preferenceSatisfaction: [
    { name: '1st Preference (Top Choice)', count: 1668, percentage: 82.0, color: '#10b981' },
    { name: '2nd Preference', count: 264, percentage: 13.0, color: '#3b82f6' },
    { name: '3rd Preference', count: 72, percentage: 3.5, color: '#f59e0b' },
    { name: 'Alternative Offer', count: 30, percentage: 1.5, color: '#8b5cf6' }
  ],
  compatibilityScoreDistribution: [
    { range: '90% - 100% (Exceptional)', count: 860, percentage: 42.3 },
    { range: '80% - 89% (High Alignment)', count: 910, percentage: 44.7 },
    { range: '70% - 79% (Moderate)', count: 204, percentage: 10.0 },
    { range: '< 70% (Flagged for Review)', count: 60, percentage: 3.0 }
  ],
  waitingListTrend: [
    { day: 'Day 1', count: 310 },
    { day: 'Day 2', count: 280 },
    { day: 'Day 3', count: 245 },
    { day: 'Day 4', count: 210 },
    { day: 'Day 5', count: 178 }
  ],
  overrideSummary: {
    totalOverrides: 63,
    categories: [
      { reason: 'Approved Medical & Accessibility Accommodations', count: 24 },
      { reason: 'Roommate Compatibility Schedule Conflict Resolution', count: 18 },
      { reason: 'Department / Scholar Proximity Request', count: 12 },
      { reason: 'Hostel Maintenance & Quota Adjustment', count: 9 }
    ]
  }
};
