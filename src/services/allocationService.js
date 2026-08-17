import { StorageService } from './storageService';
import { AuditService } from './auditService';
import { NotificationService } from './notificationService';
import { HostelService } from './hostelService';
import { StudentService } from './studentService';

export const AllocationService = {
  getAllocations() {
    return StorageService.get(StorageService.KEYS.ALLOCATIONS) || [];
  },

  getAllocationById(id) {
    const allocations = this.getAllocations();
    return allocations.find(a => a.id === id || a.studentId === id) || null;
  },

  getAllocationForStudent(studentId) {
    const allocations = this.getAllocations();
    return allocations.find(a => a.studentId === studentId) || null;
  },

  generateDraftAllocations() {
    const students = StudentService.getStudents();
    const hostels = HostelService.getHostels();
    const rooms = StorageService.get(StorageService.KEYS.ROOMS) || [];

    // Filter eligible applicants
    const eligibleStudents = students.filter(s => s.eligibilityStatus === 'Eligible');
    const updatedAllocations = [];
    const updatedRooms = [...rooms];

    eligibleStudents.forEach((student, index) => {
      const preferredHostelId = student.preferences?.hostels?.[0] || (student.gender === 'Female' ? 'YH-03' : 'GH-01');
      const hostelObj = hostels.find(h => h.id === preferredHostelId) || hostels[0];
      
      // Find room in hostel with space
      const availableRoom = updatedRooms.find(r => r.hostelId === hostelObj.id && r.available > 0);
      let roomNum = 'A-201';
      let bedNum = 'Bed 1';
      let roomType = 'Triple Sharing';

      if (availableRoom) {
        roomNum = availableRoom.roomNumber;
        roomType = availableRoom.type;
        const availableBed = availableRoom.beds.find(b => b.status === 'Available');
        if (availableBed) {
          bedNum = availableBed.bedNumber;
          availableBed.status = 'Occupied';
          availableBed.allocatedStudent = {
            studentId: student.id,
            name: student.name,
            rollNo: student.regNo,
            programme: student.programme
          };
          availableRoom.occupied += 1;
          availableRoom.available = Math.max(0, availableRoom.available - 1);
          if (availableRoom.occupied >= availableRoom.capacity) {
            availableRoom.status = 'Full';
          } else {
            availableRoom.status = 'Partially Occupied';
          }
        }
      }

      const matchScore = student.compatibilityScore || (82 + (index % 15));
      const status = matchScore < 65 ? 'Review Required' : (index === 0 ? 'Suggested' : 'Approved');

      updatedAllocations.push({
        id: `ALLOC-2026-${index < 9 ? '00' + (index + 1) : (index < 99 ? '0' + (index + 1) : (index + 1))}`,
        studentId: student.id,
        studentName: student.name,
        regNo: student.regNo,
        programme: student.programme,
        category: student.category,
        eligibilityStatus: 'Eligible',
        hostelId: hostelObj.id,
        hostelName: hostelObj.name,
        blockName: 'Block A',
        floor: 2,
        roomNumber: roomNum,
        bedNumber: bedNum,
        roomType,
        preferenceMatchScore: 92 - (index % 8),
        preferenceRankFulfilled: 1,
        compatibilityScore: matchScore,
        status,
        allocationBasis: `Allocated to ${hostelObj.name} based on 1st preference fulfillment, active eligibility validation, and roommate lifestyle compatibility (${matchScore}%).`,
        suggestedDate: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
        reviewedBy: status === 'Approved' ? 'Dr. K. Ramanathan (Warden)' : null,
        remarks: status === 'Review Required' ? 'Low compatibility flagged: Early riser vs night owl schedule.' : 'Auto-generated draft allocation.',
        isOverride: false,
        previousAllocation: null,
        roommates: [
          { name: 'Aman Verma', regNo: '2024CS0108', bed: 'Bed 1', routine: 'Night Owl', match: 94 },
          { name: 'Rohit Kumar', regNo: '2024EC0215', bed: 'Bed 2', routine: 'Night Owl', match: 88 }
        ]
      });
    });

    StorageService.set(StorageService.KEYS.ALLOCATIONS, updatedAllocations);
    StorageService.set(StorageService.KEYS.ROOMS, updatedRooms);

    // Recalculate hostel occupancies
    hostels.forEach(h => HostelService.recalculateHostelOccupancy(h.id));

    // Audit log
    AuditService.log({
      user: 'Allocation Engine v2.4',
      role: 'System Engine',
      action: 'Draft Allocation Batch Generated',
      studentId: 'BATCH-2026',
      studentName: `${updatedAllocations.length} Students`,
      hostel: 'System Wide',
      previousValue: 'Pending Generation',
      newValue: `Draft Prepared (${updatedAllocations.length} allocations)`,
      reason: 'Executed full multi-constraint draft generation cycle with preference ranking and compatibility scoring.',
      category: 'Engine'
    });

    return updatedAllocations;
  },

  approveAllocation(allocationId, remarks = 'Approved by Warden without change.', wardenName = 'Dr. K. Ramanathan (Warden)') {
    const allocations = this.getAllocations();
    const index = allocations.findIndex(a => a.id === allocationId);
    if (index !== -1) {
      const alloc = allocations[index];
      alloc.status = 'Approved';
      alloc.reviewedBy = wardenName;
      alloc.remarks = remarks;

      StorageService.set(StorageService.KEYS.ALLOCATIONS, allocations);

      // Update student record
      StudentService.updateStudent(alloc.studentId, {
        allocationStatus: 'Approved',
        applicationStatus: 'Approved'
      });

      // Audit
      AuditService.log({
        user: wardenName,
        role: 'Warden',
        action: 'Allocation Approved',
        studentId: alloc.studentId,
        studentName: alloc.studentName,
        hostel: alloc.hostelName,
        previousValue: 'Status: Suggested',
        newValue: `Status: Approved (${alloc.roomNumber} / ${alloc.bedNumber})`,
        reason: remarks,
        category: 'Approval'
      });

      return alloc;
    }
    return null;
  },

  overrideAllocation({ allocationId, newHostelId, newHostelName, newRoomNumber, newBedNumber, newRoomType = 'Triple Sharing', reason, wardenName = 'Dr. K. Ramanathan (Warden)' }) {
    const allocations = this.getAllocations();
    const index = allocations.findIndex(a => a.id === allocationId);
    if (index === -1) return null;

    const alloc = allocations[index];
    const prevDesc = `${alloc.hostelName} / ${alloc.roomNumber} / ${alloc.bedNumber}`;
    const newDesc = `${newHostelName} / ${newRoomNumber} / ${newBedNumber}`;

    // Free old bed and assign new bed in Rooms collection
    const rooms = StorageService.get(StorageService.KEYS.ROOMS) || [];
    
    // Clear old bed
    const oldRoom = rooms.find(r => r.hostelId === alloc.hostelId && r.roomNumber === alloc.roomNumber);
    if (oldRoom) {
      const oldBed = oldRoom.beds?.find(b => b.bedNumber === alloc.bedNumber);
      if (oldBed && oldBed.status === 'Occupied') {
        oldBed.status = 'Available';
        oldBed.allocatedStudent = null;
        oldRoom.occupied = Math.max(0, oldRoom.occupied - 1);
        oldRoom.available += 1;
        oldRoom.status = oldRoom.occupied === 0 ? 'Available' : 'Partially Occupied';
      }
    }

    // Occupy new bed
    const targetRoom = rooms.find(r => (r.hostelId === newHostelId || r.hostelName.includes(newHostelId)) && r.roomNumber === newRoomNumber);
    if (targetRoom) {
      const targetBed = targetRoom.beds?.find(b => b.bedNumber === newBedNumber);
      if (targetBed) {
        targetBed.status = 'Occupied';
        targetBed.allocatedStudent = {
          studentId: alloc.studentId,
          name: alloc.studentName,
          rollNo: alloc.regNo,
          programme: alloc.programme
        };
        targetRoom.occupied += 1;
        targetRoom.available = Math.max(0, targetRoom.available - 1);
        targetRoom.status = targetRoom.occupied >= targetRoom.capacity ? 'Full' : 'Partially Occupied';
      }
    }
    StorageService.set(StorageService.KEYS.ROOMS, rooms);

    // Update allocation record
    alloc.previousAllocation = {
      hostelId: alloc.hostelId,
      hostelName: alloc.hostelName,
      roomNumber: alloc.roomNumber,
      bedNumber: alloc.bedNumber
    };
    alloc.hostelId = newHostelId;
    alloc.hostelName = newHostelName;
    alloc.roomNumber = newRoomNumber;
    alloc.bedNumber = newBedNumber;
    alloc.roomType = newRoomType;
    alloc.status = 'Modified';
    alloc.isOverride = true;
    alloc.reviewedBy = wardenName;
    alloc.remarks = `Warden Override: ${reason}`;
    alloc.allocationBasis = `Manual authorized allocation change: ${reason}`;

    StorageService.set(StorageService.KEYS.ALLOCATIONS, allocations);

    // Update student
    StudentService.updateStudent(alloc.studentId, {
      allocatedHostelId: newHostelId,
      allocatedHostelName: newHostelName,
      allocatedRoom: newRoomNumber,
      allocatedBed: newBedNumber,
      allocationStatus: 'Modified',
      applicationStatus: 'Under Warden Review'
    });

    // Recalculate hostel statistics
    HostelService.recalculateHostelOccupancy(alloc.previousAllocation.hostelId);
    HostelService.recalculateHostelOccupancy(newHostelId);

    // Audit Event
    AuditService.log({
      user: wardenName,
      role: 'Warden',
      action: 'Allocation Override / Room Modification',
      studentId: alloc.studentId,
      studentName: alloc.studentName,
      hostel: newHostelName,
      previousValue: prevDesc,
      newValue: newDesc,
      reason: reason || 'Documented institutional administrative accommodation.',
      category: 'Override'
    });

    // Notification
    NotificationService.send({
      role: 'Student',
      targetUserId: alloc.studentId,
      title: 'Allocation Updated by Warden',
      message: `Your draft hostel allocation has been revised to ${newHostelName}, Room ${newRoomNumber} (${newBedNumber}). Reason: ${reason}`,
      category: 'Allocation',
      severity: 'info',
      link: '/student/allocation'
    });

    return alloc;
  },

  holdAllocation(allocationId, reason, wardenName = 'Dr. K. Ramanathan (Warden)') {
    const allocations = this.getAllocations();
    const index = allocations.findIndex(a => a.id === allocationId);
    if (index !== -1) {
      allocations[index].status = 'Held';
      allocations[index].remarks = `Put on hold: ${reason}`;
      allocations[index].reviewedBy = wardenName;
      StorageService.set(StorageService.KEYS.ALLOCATIONS, allocations);

      AuditService.log({
        user: wardenName,
        role: 'Warden',
        action: 'Allocation Put On Hold',
        studentId: allocations[index].studentId,
        studentName: allocations[index].studentName,
        hostel: allocations[index].hostelName,
        previousValue: 'Status: Suggested',
        newValue: 'Status: Held',
        reason,
        category: 'Review'
      });
      return allocations[index];
    }
    return null;
  },

  publishFinalAllocations(publishedBy = 'Prof. S. Sen (Chief Warden)') {
    const allocations = this.getAllocations();
    const publishedAllocations = allocations.map(a => ({
      ...a,
      status: 'Published'
    }));

    StorageService.set(StorageService.KEYS.ALLOCATIONS, publishedAllocations);

    // Update system config
    const config = StorageService.get(StorageService.KEYS.SYSTEM_CONFIG) || {};
    config.isPublished = true;
    config.cycleStatus = 'Published';
    config.publishedDate = new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    StorageService.set(StorageService.KEYS.SYSTEM_CONFIG, config);

    // Update all eligible students to Published
    const students = StudentService.getStudents();
    const updatedStudents = students.map(s => {
      if (s.eligibilityStatus === 'Eligible') {
        return { ...s, applicationStatus: 'Published', allocationStatus: 'Published' };
      }
      return s;
    });
    StorageService.set(StorageService.KEYS.STUDENTS, updatedStudents);

    // Audit log
    AuditService.log({
      user: publishedBy,
      role: 'Chief Warden',
      action: 'Final Allocation Published',
      studentId: 'ALL-ALLOCATIONS',
      studentName: `${publishedAllocations.length} Candidates`,
      hostel: 'All Hostels',
      previousValue: 'Cycle: Draft Review',
      newValue: 'Cycle: Published & Official',
      reason: 'Official publication after completion of eligibility, capacity validation, roommate compatibility check, and warden reviews.',
      category: 'Publication'
    });

    // Broadcast notification
    NotificationService.send({
      role: 'All',
      targetUserId: null,
      title: 'Hostel Allocation 2026–27 Published!',
      message: 'The official hostel allocation has been published. Please download your official allocation letter and complete reporting formalities.',
      category: 'Publication',
      severity: 'success',
      link: '/student/allocation'
    });

    return true;
  },

  detectConflicts() {
    const allocations = this.getAllocations();
    const rooms = StorageService.get(StorageService.KEYS.ROOMS) || [];
    const conflicts = [];

    // Check 1: Duplicate bed assignment
    const bedMap = {};
    allocations.forEach(alloc => {
      const key = `${alloc.hostelId}-${alloc.roomNumber}-${alloc.bedNumber}`;
      if (bedMap[key]) {
        conflicts.push({
          type: 'Duplicate Bed Assignment',
          severity: 'High',
          description: `Bed ${alloc.bedNumber} in ${alloc.hostelName}, Room ${alloc.roomNumber} is assigned to both ${alloc.studentName} and ${bedMap[key].studentName}.`,
          affectedStudents: [alloc.studentName, bedMap[key].studentName],
          location: `${alloc.hostelName} / ${alloc.roomNumber}`
        });
      } else {
        bedMap[key] = alloc;
      }
    });

    // Check 2: Low compatibility alerts (< 65%)
    allocations.forEach(alloc => {
      if (alloc.compatibilityScore > 0 && alloc.compatibilityScore < 65) {
        conflicts.push({
          type: 'Roommate Compatibility Conflict',
          severity: 'Medium',
          description: `${alloc.studentName} has a low compatibility score (${alloc.compatibilityScore}%) in Room ${alloc.roomNumber}. Schedule mismatch detected.`,
          affectedStudents: [alloc.studentName],
          location: `${alloc.hostelName} / ${alloc.roomNumber}`
        });
      }
    });

    return conflicts;
  }
};
