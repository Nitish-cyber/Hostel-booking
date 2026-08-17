import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { FilterBar } from '../../components/common/FilterBar';
import { RoomCard } from '../../components/inventory/RoomCard';
import { RoomDetailModal } from '../../components/inventory/RoomDetailModal';
import { HostelService } from '../../services/hostelService';
import { Building2, Bed, CheckCircle, ShieldAlert, Wrench, User } from 'lucide-react';

export const RoomsBedVisualizerPage = () => {
  const { hostels } = useApp();

  const [selectedHostelId, setSelectedHostelId] = useState('GH-01');
  const [selectedFloor, setSelectedFloor] = useState('2');
  const [statusFilter, setStatusFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedRoomModal, setSelectedRoomModal] = useState(null);

  const rooms = HostelService.getRooms({
    hostelId: selectedHostelId,
    floor: selectedFloor !== 'All' ? Number(selectedFloor) : null,
    status: statusFilter !== 'All' ? statusFilter : null
  });

  const filteredRooms = rooms.filter(r => {
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      return (
        r.roomNumber.toLowerCase().includes(q) ||
        r.type.toLowerCase().includes(q) ||
        r.beds?.some(b => b.allocatedStudent?.name.toLowerCase().includes(q))
      );
    }
    return true;
  });

  const currentHostel = hostels.find(h => h.id === selectedHostelId) || hostels[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        title="Interactive Room & Bed Floor Plan Visualizer"
        subtitle="Live floor-level spatial inventory with individual bed slot occupancy indicators"
        breadcrumbs={['Inventory', 'Floor Plan Visualizer']}
      />

      {/* Legend & Summary Ribbon */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-4 flex-wrap">
          <span className="font-bold text-slate-700 uppercase tracking-wider text-[11px]">
            Bed Status Key:
          </span>
          <div className="flex items-center gap-1.5 font-medium text-emerald-800">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span>Available</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-blue-800">
            <span className="w-3 h-3 rounded-full bg-blue-500" />
            <span>Occupied</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-purple-800">
            <span className="w-3 h-3 rounded-full bg-purple-500" />
            <span>Reserved Quota</span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-rose-800">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span>Maintenance</span>
          </div>
        </div>

        <div className="text-slate-500 font-medium">
          Showing <strong className="text-slate-900">{filteredRooms.length}</strong> rooms on selected floor
        </div>
      </div>

      {/* Controls: Hostel, Floor, Status */}
      <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div>
          <label className="block font-bold text-slate-700 mb-1">Select Hostel</label>
          <select
            value={selectedHostelId}
            onChange={(e) => setSelectedHostelId(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-slate-800 focus:ring-1 focus:ring-brand-500"
          >
            {hostels.map((h) => (
              <option key={h.id} value={h.id}>
                {h.code} - {h.name} ({h.type})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">Floor Level</label>
          <select
            value={selectedFloor}
            onChange={(e) => setSelectedFloor(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-bold text-slate-800 focus:ring-1 focus:ring-brand-500"
          >
            <option value="All">All Floors</option>
            <option value="1">Floor 1 (Ground)</option>
            <option value="2">Floor 2</option>
            <option value="3">Floor 3</option>
            <option value="4">Floor 4</option>
          </select>
        </div>

        <div>
          <label className="block font-bold text-slate-700 mb-1">Room Status Filter</label>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:ring-1 focus:ring-brand-500"
          >
            <option value="All">All Statuses</option>
            <option value="Available">Available (Empty Beds)</option>
            <option value="Partially Occupied">Partially Occupied</option>
            <option value="Full">Full</option>
            <option value="Maintenance">Maintenance</option>
          </select>
        </div>
      </div>

      {/* Visual Room Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredRooms.map((room) => (
          <RoomCard
            key={room.roomId}
            room={room}
            onSelectRoom={(r) => setSelectedRoomModal(r)}
            onSelectBed={(b) => {
              if (b.allocatedStudent) {
                alert(`Allocated Student: ${b.allocatedStudent.name} (${b.allocatedStudent.programme || b.allocatedStudent.rollNo})`);
              }
            }}
          />
        ))}
      </div>

      {/* Room Detail Modal */}
      <RoomDetailModal
        room={selectedRoomModal}
        isOpen={Boolean(selectedRoomModal)}
        onClose={() => setSelectedRoomModal(null)}
      />
    </div>
  );
};
