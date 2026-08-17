import { StorageService } from './storageService';

export const HostelService = {
  getHostels() {
    return StorageService.get(StorageService.KEYS.HOSTELS) || [];
  },

  getHostelById(id) {
    const hostels = this.getHostels();
    return hostels.find(h => h.id === id || h.code === id) || null;
  },

  getRooms(filter = {}) {
    let rooms = StorageService.get(StorageService.KEYS.ROOMS) || [];
    if (filter.hostelId) {
      rooms = rooms.filter(r => r.hostelId === filter.hostelId);
    }
    if (filter.blockId) {
      rooms = rooms.filter(r => r.blockId === filter.blockId);
    }
    if (filter.floor !== undefined && filter.floor !== null && filter.floor !== '') {
      rooms = rooms.filter(r => r.floor === Number(filter.floor));
    }
    if (filter.status && filter.status !== 'All') {
      rooms = rooms.filter(r => r.status === filter.status);
    }
    if (filter.capacity) {
      rooms = rooms.filter(r => r.capacity === Number(filter.capacity));
    }
    return rooms;
  },

  getRoomById(roomId) {
    const rooms = StorageService.get(StorageService.KEYS.ROOMS) || [];
    return rooms.find(r => r.roomId === roomId) || null;
  },

  updateRoomStatus(roomId, newStatus) {
    const rooms = StorageService.get(StorageService.KEYS.ROOMS) || [];
    const updated = rooms.map(r => {
      if (r.roomId === roomId) {
        return { ...r, status: newStatus };
      }
      return r;
    });
    StorageService.set(StorageService.KEYS.ROOMS, updated);
  },

  recalculateHostelOccupancy(hostelId) {
    const hostels = StorageService.get(StorageService.KEYS.HOSTELS) || [];
    const rooms = StorageService.get(StorageService.KEYS.ROOMS) || [];
    const hostelRooms = rooms.filter(r => r.hostelId === hostelId);

    let totalCapacity = 0;
    let totalOccupied = 0;
    let totalAvailable = 0;
    let totalReserved = 0;
    let totalMaintenance = 0;

    hostelRooms.forEach(room => {
      totalCapacity += room.capacity;
      totalOccupied += room.occupied;
      totalAvailable += room.available;
      totalReserved += room.reserved;
      totalMaintenance += room.maintenance;
    });

    const updatedHostels = hostels.map(h => {
      if (h.id === hostelId) {
        const rate = totalCapacity > 0 ? Number(((totalOccupied / totalCapacity) * 100).toFixed(1)) : 0;
        return {
          ...h,
          capacity: totalCapacity > 0 ? totalCapacity : h.capacity,
          occupied: totalOccupied,
          available: totalAvailable,
          reserved: totalReserved,
          maintenance: totalMaintenance,
          occupancyRate: rate,
          status: rate >= 90 ? 'Near Capacity' : 'Operational'
        };
      }
      return h;
    });

    StorageService.set(StorageService.KEYS.HOSTELS, updatedHostels);
  }
};
