import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useApp } from '../../context/AppContext';
import { SectionHeader } from '../../components/common/SectionHeader';
import { StatusBadge } from '../../components/common/StatusBadge';
import { RoomCard } from '../../components/inventory/RoomCard';
import { RoomDetailModal } from '../../components/inventory/RoomDetailModal';
import { HostelService } from '../../services/hostelService';
import {
  Building2,
  Bed,
  Users,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  ArrowLeft,
  Filter,
  Sparkles,
  Wifi,
  ShieldCheck
} from 'lucide-react';

export const HostelDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { hostels } = useApp();

  const hostel = hostels.find(h => h.id === id || h.code === id) || hostels[0];
  const [selectedBlockId, setSelectedBlockId] = useState(hostel.blocks?.[0]?.id || 'GH01-A');
  const [selectedFloor, setSelectedFloor] = useState('All');
  const [selectedRoomModal, setSelectedRoomModal] = useState(null);

  const rooms = HostelService.getRooms({
    hostelId: hostel.id,
    blockId: selectedBlockId,
    floor: selectedFloor !== 'All' ? Number(selectedFloor) : null
  });

  const activeBlock = hostel.blocks?.find(b => b.id === selectedBlockId) || hostel.blocks?.[0];

  return (
    <div className="space-y-6">
      <SectionHeader
        title={hostel.name}
        subtitle={`${hostel.category} • Capacity: ${hostel.capacity} beds (${hostel.occupancyRate}% Occupied)`}
        badge={<StatusBadge status={hostel.status} size="md" />}
        breadcrumbs={['Hostels', hostel.code]}
        actions={
          <button
            onClick={() => navigate('/hostels')}
            className="px-3.5 py-2 text-xs font-semibold rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-200 flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Hostels</span>
          </button>
        }
      />

      {/* Hostel Overview Card */}
      <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-card space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">{hostel.name}</h3>
            <p className="text-xs text-slate-600 mt-1 max-w-2xl leading-relaxed">{hostel.description}</p>
          </div>

          <div className="flex items-center gap-4 text-xs font-mono bg-slate-50 p-3 rounded-xl border border-slate-200">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Occupied</span>
              <span className="font-bold text-blue-700 text-base">{hostel.occupied}</span>
            </div>
            <div className="border-l border-slate-200 pl-4">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Available</span>
              <span className="font-bold text-emerald-700 text-base">{hostel.available}</span>
            </div>
            <div className="border-l border-slate-200 pl-4">
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Rate</span>
              <span className="font-bold text-slate-900 text-base">{hostel.occupancyRate}%</span>
            </div>
          </div>
        </div>

        {/* Warden & Amenities info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Resident Warden Office</span>
            <p className="font-bold text-slate-900">{hostel.warden?.name}</p>
            <p className="text-slate-600">{hostel.warden?.office}</p>
            <div className="flex items-center gap-4 text-[11px] text-slate-500 pt-1">
              <span>{hostel.warden?.email}</span>
              <span>{hostel.warden?.phone}</span>
            </div>
          </div>

          <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1.5">
            <span className="text-[10px] uppercase font-bold text-slate-400 block">Hostel Infrastructure</span>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {hostel.amenities?.map((amenity, idx) => (
                <span key={idx} className="px-2 py-0.5 rounded-md bg-white border border-slate-200 text-slate-700 font-medium text-[11px]">
                  {amenity}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Block Selector Cards */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-slate-900">Residential Wings & Blocks</h3>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {hostel.blocks?.map((block) => {
            const isSelected = selectedBlockId === block.id;

            return (
              <div
                key={block.id}
                onClick={() => {
                  setSelectedBlockId(block.id);
                  setSelectedFloor('All');
                }}
                className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${
                  isSelected
                    ? 'border-brand-600 bg-brand-50/40 shadow-xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-bold text-sm text-slate-900">{block.name}</h4>
                  <span className="text-xs px-2 py-0.5 rounded bg-slate-100 font-medium text-slate-600">
                    {block.floors} Floors
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-slate-600 pt-1">
                  <div>Capacity: <strong className="text-slate-900">{block.totalBeds}</strong></div>
                  <div>Available: <strong className="text-emerald-700">{block.availableBeds} beds</strong></div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Floor & Room Visual Grid */}
      <div className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-200 pb-3">
          <div>
            <h3 className="text-sm font-bold text-slate-900">
              Rooms in {activeBlock?.name || 'Block A'} ({rooms.length} Rooms Loaded)
            </h3>
            <p className="text-xs text-slate-500">Live room configurations with clickable bed statuses</p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="font-semibold text-slate-500">Filter Floor:</span>
            <select
              value={selectedFloor}
              onChange={(e) => setSelectedFloor(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1 text-xs font-semibold text-slate-800 focus:ring-1 focus:ring-brand-500"
            >
              <option value="All">All Floors (1 to {activeBlock?.floors || 4})</option>
              {Array.from({ length: activeBlock?.floors || 4 }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  Floor {i + 1}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {rooms.map((room) => (
            <RoomCard
              key={room.roomId}
              room={room}
              onSelectRoom={(r) => setSelectedRoomModal(r)}
              onSelectBed={(b) => {
                if (b.allocatedStudent) {
                  alert(`Bed occupied by: ${b.allocatedStudent.name} (${b.allocatedStudent.rollNo})`);
                }
              }}
            />
          ))}
        </div>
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
