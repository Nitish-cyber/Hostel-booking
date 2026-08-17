import { StorageService } from './storageService';
import { evaluateStudentEligibility } from '../data/eligibility';

export const StudentService = {
  getStudents() {
    return StorageService.get(StorageService.KEYS.STUDENTS) || [];
  },

  getStudentById(id) {
    const students = this.getStudents();
    return students.find(s => s.id === id || s.regNo === id) || null;
  },

  getStudentProfile(studentId = 'STU-2026-001') {
    return this.getStudentById(studentId);
  },

  updateStudent(studentId, updatedData) {
    const students = this.getStudents();
    const index = students.findIndex(s => s.id === studentId);
    if (index !== -1) {
      students[index] = { ...students[index], ...updatedData };
      StorageService.set(StorageService.KEYS.STUDENTS, students);
      return students[index];
    }
    return null;
  },

  submitApplication(studentId, applicationData) {
    const student = this.getStudentById(studentId);
    if (!student) return null;

    const mergedStudent = {
      ...student,
      ...applicationData,
      applicationStatus: 'Under Verification',
      submittedAt: new Date().toISOString()
    };

    // Run eligibility validation
    const eligibilityResult = evaluateStudentEligibility(mergedStudent);
    mergedStudent.eligibilityStatus = eligibilityResult.overallStatus;
    if (eligibilityResult.overallStatus === 'Ineligible') {
      mergedStudent.ineligibilityReason = eligibilityResult.summary;
      mergedStudent.applicationStatus = 'Ineligible';
    } else {
      mergedStudent.applicationStatus = 'Under Warden Review';
    }

    this.updateStudent(studentId, mergedStudent);
    return mergedStudent;
  },

  acknowledgeAllocation(studentId) {
    const student = this.getStudentById(studentId);
    if (student) {
      this.updateStudent(studentId, {
        allocationAcknowledged: true,
        acknowledgedAt: new Date().toISOString()
      });
      return true;
    }
    return false;
  }
};
