import React, { createContext, useContext, useState, useEffect } from 'react';
import { StorageService } from '../services/storageService';

const ROLES = {
  Student: {
    id: 'student-01',
    role: 'Student',
    name: 'Rahul Sharma',
    subtitle: 'B.Tech CSE, Semester 4',
    regNo: '2024CS0142',
    avatar: 'RS',
    studentId: 'STU-2026-001',
    badgeColor: 'bg-blue-100 text-blue-800 border-blue-200'
  },
  Warden: {
    id: 'warden-01',
    role: 'Warden',
    name: 'Dr. K. Ramanathan',
    subtitle: 'Warden, Ganga Hostel (GH-01)',
    avatar: 'KR',
    department: 'Associate Professor, Mechanical Dept.',
    badgeColor: 'bg-emerald-100 text-emerald-800 border-emerald-200'
  },
  'Chief Warden': {
    id: 'chief-warden-01',
    role: 'Chief Warden',
    name: 'Prof. S. Sen',
    subtitle: 'Chief Warden & Housing Council Chair',
    avatar: 'SS',
    department: 'Professor, Electrical Engineering',
    badgeColor: 'bg-purple-100 text-purple-800 border-purple-200'
  },
  'Hostel Administrator': {
    id: 'admin-01',
    role: 'Hostel Administrator',
    name: 'M. Verma',
    subtitle: 'Hostel Allotment & Estates Desk',
    avatar: 'MV',
    department: 'Hostel Central Administration Office',
    badgeColor: 'bg-amber-100 text-amber-800 border-amber-200'
  },
  'Dean / Student Welfare': {
    id: 'dean-01',
    role: 'Dean / Student Welfare',
    name: 'Prof. R. K. Gupta',
    subtitle: 'Dean, Student Welfare & Institutional Governance',
    avatar: 'RG',
    department: 'Office of Dean (Student Welfare)',
    badgeColor: 'bg-indigo-100 text-indigo-800 border-indigo-200'
  },
  'System Administrator': {
    id: 'sysadmin-01',
    role: 'System Administrator',
    name: 'Tech & Governance Cell',
    subtitle: 'University IT & Allocation Systems',
    avatar: 'TC',
    department: 'Central Computer Center',
    badgeColor: 'bg-slate-100 text-slate-800 border-slate-300'
  }
};

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState(() => {
    return StorageService.get(StorageService.KEYS.USER_ROLE) || 'Student';
  });

  const currentUser = ROLES[currentRole] || ROLES.Student;

  const setRole = (role) => {
    if (ROLES[role]) {
      setCurrentRole(role);
      StorageService.set(StorageService.KEYS.USER_ROLE, role);
    }
  };

  return (
    <AuthContext.Provider value={{ currentRole, currentUser, setRole, ROLES }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
