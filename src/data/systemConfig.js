export const SYSTEM_CONFIG = {
  academicYear: '2026–27',
  term: 'Autumn Semester',
  cycleName: 'Main Hostel Allocation Cycle 2026–27',
  cycleStatus: 'Warden Review Phase', // Application, Eligibility Verification, Draft Prepared, Warden Review, Final Publication
  isPublished: false,
  publishedDate: null,
  weights: {
    studySchedule: 25,
    sleepSchedule: 25,
    roomEnvironment: 20,
    cleanliness: 15,
    routineHabits: 15
  },
  thresholds: {
    minNonLocalDistanceKm: 25,
    minCgpa: 5.0,
    compatibilityReviewThreshold: 65,
    nearCapacityWarningThreshold: 90
  },
  quotas: {
    generalPercent: 40.5,
    obcPercent: 27.0,
    scPercent: 15.0,
    stPercent: 7.5,
    ewsPercent: 10.0,
    pwdHorizontalPercent: 5.0
  }
};
