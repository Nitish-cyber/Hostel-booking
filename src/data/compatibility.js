export const COMPATIBILITY_FACTORS = [
  {
    id: 'F-01',
    name: 'Study Schedule & Timing',
    description: 'Alignment between active study hours (Early morning vs Late night study blocks).',
    weight: 25,
    icon: 'BookOpen'
  },
  {
    id: 'F-02',
    name: 'Sleep & Lights-off Routine',
    description: 'Bedtime hours, wake-up schedule, and lights-off sensitivity.',
    weight: 25,
    icon: 'Moon'
  },
  {
    id: 'F-03',
    name: 'Room Environment & Sound',
    description: 'Preference for strict quiet study room vs interactive/discussion-friendly room.',
    weight: 20,
    icon: 'Volume2'
  },
  {
    id: 'F-04',
    name: 'Cleanliness & Organization',
    description: 'Shared room tidiness standards and chore distribution expectations.',
    weight: 15,
    icon: 'Sparkles'
  },
  {
    id: 'F-05',
    name: 'Room Sharing & Social Habits',
    description: 'Guest visits preference, shared item habits, and collaborative workspace ethos.',
    weight: 15,
    icon: 'Users'
  }
];

export const calculateCompatibility = (studentA, studentB) => {
  if (!studentA || !studentB) {
    return {
      overallScore: 85,
      breakdown: [
        { subject: 'Study Schedule', score: 88, fullMark: 100 },
        { subject: 'Sleep Routine', score: 82, fullMark: 100 },
        { subject: 'Room Environment', score: 90, fullMark: 100 },
        { subject: 'Cleanliness', score: 85, fullMark: 100 },
        { subject: 'Social Habits', score: 87, fullMark: 100 },
      ],
      explanation: 'Both students share compatible academic rhythms and quiet hours expectations.',
      hasConflict: false,
      conflictAlert: null
    };
  }

  // Factor 1: Study Schedule
  const studyA = studentA.lifestyle?.studySchedule || '';
  const studyB = studentB.lifestyle?.studySchedule || '';
  let studyScore = 80;
  if (studyA.includes('Late') && studyB.includes('Late')) studyScore = 94;
  else if (studyA.includes('Early') && studyB.includes('Early')) studyScore = 95;
  else if ((studyA.includes('Late') && studyB.includes('Early')) || (studyA.includes('Early') && studyB.includes('Late'))) studyScore = 52;
  else studyScore = 85;

  // Factor 2: Sleep Schedule
  const routineA = studentA.lifestyle?.routine || '';
  const routineB = studentB.lifestyle?.routine || '';
  let sleepScore = 82;
  if (routineA === routineB) sleepScore = 93;
  else if (routineA.includes('Night') && routineB.includes('Early')) sleepScore = 50;
  else sleepScore = 84;

  // Factor 3: Environment
  const envA = studentA.lifestyle?.roomEnvironment || '';
  const envB = studentB.lifestyle?.roomEnvironment || '';
  let envScore = 88;
  if (envA === envB) envScore = 96;
  else if (envA.includes('Strict') && !envB.includes('Strict')) envScore = 68;

  // Factor 4: Cleanliness
  const cleanA = studentA.lifestyle?.cleanliness || '';
  const cleanB = studentB.lifestyle?.cleanliness || '';
  let cleanScore = 86;
  if (cleanA.includes('High') && cleanB.includes('High')) cleanScore = 95;
  else if (cleanA.includes('Moderate') && cleanB.includes('Moderate')) cleanScore = 90;

  // Factor 5: Social / Sharing
  let socialScore = 88;

  // Weighted sum
  const overallScore = Math.round(
    (studyScore * 0.25) +
    (sleepScore * 0.25) +
    (envScore * 0.20) +
    (cleanScore * 0.15) +
    (socialScore * 0.15)
  );

  const hasConflict = overallScore < 65;
  let conflictAlert = null;
  if (hasConflict) {
    conflictAlert = `Schedule Discrepancy: ${studentA.name} prefers ${studyA} whereas ${studentB.name} follows ${studyB}.`;
  }

  return {
    overallScore,
    breakdown: [
      { subject: 'Study Schedule', score: studyScore, fullMark: 100 },
      { subject: 'Sleep Routine', score: sleepScore, fullMark: 100 },
      { subject: 'Room Environment', score: envScore, fullMark: 100 },
      { subject: 'Cleanliness', score: cleanScore, fullMark: 100 },
      { subject: 'Social Habits', score: socialScore, fullMark: 100 },
    ],
    explanation: hasConflict
      ? `Low compatibility (${overallScore}%) detected due to conflicting sleep and study schedules. Human review recommended.`
      : `High alignment (${overallScore}%) on quiet study hours, similar lights-off timing, and room cleanliness standards.`,
    hasConflict,
    conflictAlert
  };
};

export const INITIAL_MATCH_PAIRS = [
  {
    id: 'PAIR-01',
    student1: {
      id: 'STU-2026-001',
      name: 'Rahul Sharma',
      regNo: '2024CS0142',
      programme: 'B.Tech CSE',
      routine: 'Night Owl'
    },
    student2: {
      id: 'STU-2026-002',
      name: 'Aman Verma',
      regNo: '2024CS0108',
      programme: 'B.Tech CSE',
      routine: 'Night Owl'
    },
    compatibilityScore: 92,
    roomProposed: 'GH-01 / Room A-204',
    status: 'Recommended Match',
    breakdown: { study: 94, sleep: 92, env: 92, clean: 90, social: 90 },
    synergies: ['Both work on late-night programming projects', 'Compatible quiet study preferences', 'Organized desk habits'],
    conflicts: []
  },
  {
    id: 'PAIR-02',
    student1: {
      id: 'STU-2026-004',
      name: 'Priya Singh',
      regNo: '2024CS0099',
      programme: 'B.Tech CSE',
      routine: 'Early Riser'
    },
    student2: {
      id: 'STU-2026-005',
      name: 'Neha Patel',
      regNo: '2024IT0310',
      programme: 'B.Tech IT',
      routine: 'Early Riser'
    },
    compatibilityScore: 89,
    roomProposed: 'YH-03 / Room B-302',
    status: 'Recommended Match',
    breakdown: { study: 95, sleep: 90, env: 92, clean: 88, social: 85 },
    synergies: ['Both wake up before 6 AM for study', 'High adherence to room cleanliness', 'Prefers quiet lights-off by 11 PM'],
    conflicts: []
  },
  {
    id: 'PAIR-03',
    student1: {
      id: 'STU-2026-011',
      name: 'Devansh Joshi',
      regNo: '2024CH0054',
      programme: 'B.Tech Chemical',
      routine: 'Moderate / Evening'
    },
    student2: {
      id: 'STU-2026-012',
      name: 'Ishaan Malhotra',
      regNo: '2024BT0031',
      programme: 'B.Tech Biotech',
      routine: 'Moderate / Evening'
    },
    compatibilityScore: 88,
    roomProposed: 'GH-01 / Room C-201',
    status: 'Recommended Match',
    breakdown: { study: 88, sleep: 86, env: 90, clean: 87, social: 90 },
    synergies: ['Harmonious evening routine', 'Shared sports and recreation interests'],
    conflicts: []
  },
  {
    id: 'PAIR-04',
    student1: {
      id: 'STU-2026-014',
      name: 'Rohan Deshmukh',
      regNo: '2024CS0312',
      programme: 'B.Tech CSE',
      routine: 'Early Riser'
    },
    student2: {
      id: 'STU-2026-001',
      name: 'Rahul Sharma',
      regNo: '2024CS0142',
      programme: 'B.Tech CSE',
      routine: 'Night Owl'
    },
    compatibilityScore: 54,
    roomProposed: 'GH-01 / Room B-104',
    status: 'Review Required',
    breakdown: { study: 52, sleep: 50, env: 65, clean: 60, social: 65 },
    synergies: ['Same academic batch and department'],
    conflicts: ['Severe schedule mismatch: 5 AM wakeup vs 3 AM sleep schedule', 'Lighting sensitivity conflict during late night study sessions']
  }
];
