import { StorageService } from './storageService';

export const WaitingListService = {
  getWaitingList() {
    return StorageService.get(StorageService.KEYS.WAITING_LIST) || [];
  },

  getWaitingCount() {
    return this.getWaitingList().length;
  },

  releaseVacancy(studentId, targetHostelId, targetRoomNumber, targetBedNumber) {
    const list = this.getWaitingList();
    const student = list.find(s => s.studentId === studentId);
    if (!student) return false;

    // Remove from waiting list
    const updatedList = list.filter(s => s.studentId !== studentId).map((s, idx) => ({ ...s, rank: idx + 1 }));
    StorageService.set(StorageService.KEYS.WAITING_LIST, updatedList);

    return true;
  }
};
