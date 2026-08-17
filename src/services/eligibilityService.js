import { StorageService } from './storageService';
import { evaluateStudentEligibility } from '../data/eligibility';

export const EligibilityService = {
  getRules() {
    return StorageService.get(StorageService.KEYS.RULES) || [];
  },

  updateRule(ruleId, updatedData) {
    const rules = this.getRules();
    const updated = rules.map(r => {
      if (r.id === ruleId) {
        return { ...r, ...updatedData, lastUpdated: 'Today' };
      }
      return r;
    });
    StorageService.set(StorageService.KEYS.RULES, updated);
  },

  validateStudent(student) {
    return evaluateStudentEligibility(student);
  },

  validateAllStudents(students) {
    return students.map(s => ({
      student: s,
      evaluation: evaluateStudentEligibility(s)
    }));
  }
};
