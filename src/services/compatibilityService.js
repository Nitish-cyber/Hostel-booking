import { StorageService } from './storageService';
import { calculateCompatibility, COMPATIBILITY_FACTORS } from '../data/compatibility';

export const CompatibilityService = {
  getFactors() {
    return COMPATIBILITY_FACTORS;
  },

  getMatchPairs() {
    return StorageService.get(StorageService.KEYS.MATCH_PAIRS) || [];
  },

  evaluatePair(studentA, studentB) {
    return calculateCompatibility(studentA, studentB);
  },

  updateMatchPair(pairId, status) {
    const pairs = this.getMatchPairs();
    const updated = pairs.map(p => {
      if (p.id === pairId) {
        return { ...p, status };
      }
      return p;
    });
    StorageService.set(StorageService.KEYS.MATCH_PAIRS, updated);
  }
};
