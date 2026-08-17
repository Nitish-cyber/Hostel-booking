import { INITIAL_HOSTELS, INITIAL_ROOMS } from '../data/hostels';
import { INITIAL_STUDENTS } from '../data/students';
import { INITIAL_ALLOCATIONS } from '../data/allocations';
import { INITIAL_WAITING_LIST } from '../data/waitingList';
import { INITIAL_NOTIFICATIONS, INITIAL_ANNOUNCEMENTS } from '../data/notifications';
import { INITIAL_AUDIT_LOGS } from '../data/audit';
import { SYSTEM_CONFIG } from '../data/systemConfig';
import { ELIGIBILITY_RULES } from '../data/eligibility';
import { INITIAL_MATCH_PAIRS } from '../data/compatibility';

const KEYS = {
  HOSTELS: 'p03_hostels',
  ROOMS: 'p03_rooms',
  STUDENTS: 'p03_students',
  ALLOCATIONS: 'p03_allocations',
  WAITING_LIST: 'p03_waiting_list',
  NOTIFICATIONS: 'p03_notifications',
  ANNOUNCEMENTS: 'p03_announcements',
  AUDIT_LOGS: 'p03_audit_logs',
  SYSTEM_CONFIG: 'p03_system_config',
  RULES: 'p03_eligibility_rules',
  MATCH_PAIRS: 'p03_match_pairs',
  USER_ROLE: 'p03_current_role'
};

export const StorageService = {
  init() {
    if (!localStorage.getItem(KEYS.HOSTELS)) {
      localStorage.setItem(KEYS.HOSTELS, JSON.stringify(INITIAL_HOSTELS));
    }
    if (!localStorage.getItem(KEYS.ROOMS)) {
      localStorage.setItem(KEYS.ROOMS, JSON.stringify(INITIAL_ROOMS));
    }
    if (!localStorage.getItem(KEYS.STUDENTS)) {
      localStorage.setItem(KEYS.STUDENTS, JSON.stringify(INITIAL_STUDENTS));
    }
    if (!localStorage.getItem(KEYS.ALLOCATIONS)) {
      localStorage.setItem(KEYS.ALLOCATIONS, JSON.stringify(INITIAL_ALLOCATIONS));
    }
    if (!localStorage.getItem(KEYS.WAITING_LIST)) {
      localStorage.setItem(KEYS.WAITING_LIST, JSON.stringify(INITIAL_WAITING_LIST));
    }
    if (!localStorage.getItem(KEYS.NOTIFICATIONS)) {
      localStorage.setItem(KEYS.NOTIFICATIONS, JSON.stringify(INITIAL_NOTIFICATIONS));
    }
    if (!localStorage.getItem(KEYS.ANNOUNCEMENTS)) {
      localStorage.setItem(KEYS.ANNOUNCEMENTS, JSON.stringify(INITIAL_ANNOUNCEMENTS));
    }
    if (!localStorage.getItem(KEYS.AUDIT_LOGS)) {
      localStorage.setItem(KEYS.AUDIT_LOGS, JSON.stringify(INITIAL_AUDIT_LOGS));
    }
    if (!localStorage.getItem(KEYS.SYSTEM_CONFIG)) {
      localStorage.setItem(KEYS.SYSTEM_CONFIG, JSON.stringify(SYSTEM_CONFIG));
    }
    if (!localStorage.getItem(KEYS.RULES)) {
      localStorage.setItem(KEYS.RULES, JSON.stringify(ELIGIBILITY_RULES));
    }
    if (!localStorage.getItem(KEYS.MATCH_PAIRS)) {
      localStorage.setItem(KEYS.MATCH_PAIRS, JSON.stringify(INITIAL_MATCH_PAIRS));
    }
    if (!localStorage.getItem(KEYS.USER_ROLE)) {
      localStorage.setItem(KEYS.USER_ROLE, 'Student');
    }
  },

  get(key) {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (e) {
      console.error(`Error reading ${key} from localStorage`, e);
      return null;
    }
  },

  set(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      // Dispatch custom window storage event so context/hooks update reactively
      window.dispatchEvent(new Event('app-storage-update'));
    } catch (e) {
      console.error(`Error saving ${key} to localStorage`, e);
    }
  },

  resetToDefault() {
    localStorage.removeItem(KEYS.HOSTELS);
    localStorage.removeItem(KEYS.ROOMS);
    localStorage.removeItem(KEYS.STUDENTS);
    localStorage.removeItem(KEYS.ALLOCATIONS);
    localStorage.removeItem(KEYS.WAITING_LIST);
    localStorage.removeItem(KEYS.NOTIFICATIONS);
    localStorage.removeItem(KEYS.ANNOUNCEMENTS);
    localStorage.removeItem(KEYS.AUDIT_LOGS);
    localStorage.removeItem(KEYS.SYSTEM_CONFIG);
    localStorage.removeItem(KEYS.RULES);
    localStorage.removeItem(KEYS.MATCH_PAIRS);
    this.init();
    window.dispatchEvent(new Event('app-storage-update'));
  },

  KEYS
};
