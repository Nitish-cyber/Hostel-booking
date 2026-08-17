import React from 'react';
import { Modal } from '../common/Modal';
import { StatusBadge } from '../common/StatusBadge';
import { BedCard } from './RoomCard';
import { Users, Shield, Zap, Wifi, Wind, CheckCircle2 } from 'lucide-react';

export const RoomDetailModal = ({ room, isOpen, onClose }) => {
  if (!room) return null;

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={`Room Specification: ${room.roomNumber}`}
      subtitle={`${room.hostelName} • ${room.blockName} • Floor ${room.floor}`}
      maxWidth="max-w-3xl"
      footer={
        <button
          onClick={onClose}
          className="px-4 py-2 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800"
        >
          Close Specification
        </button>
      }
    >
      <div className="space-y-6">
        {/* Status Summary */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="block text-[10px] uppercase font-bold text-slate-400">Room Status</span>
            <div className="mt-1">
              <StatusBadge status={room.status} size="xs" />
            </div>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="block text-[10px] uppercase font-bold text-slate-400">Total Capacity</span>
            <span className="text-lg font-bold text-slate-900">{room.capacity} Beds</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="block text-[10px] uppercase font-bold text-slate-400">Occupied</span>
            <span className="text-lg font-bold text-blue-700">{room.occupied}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
            <span className="block text-[10px] uppercase font-bold text-slate-400">Available</span>
            <span className="text-lg font-bold text-emerald-700">{room.available}</span>
          </div>
        </div>

        {/* Assigned Beds & Residents */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Bed Inventory & Allocated Residents
          </h4>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {room.beds?.map((bed) => (
              <BedCard key={bed.bedId} bed={bed} />
            ))}
          </div>
        </div>

        {/* Room Features & Utilities */}
        <div>
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
            Room Amenities & Compliance
          </h4>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-700">
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <Wifi className="w-4 h-4 text-brand-600" />
              <span>Gigabit LAN & Wi-Fi 6</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <Zap className="w-4 h-4 text-amber-600" />
              <span>Individual Power Ports</span>
            </div>
            <div className="flex items-center gap-2 p-2.5 rounded-lg bg-slate-50 border border-slate-200">
              <Wind className="w-4 h-4 text-blue-600" />
              <span>Cross-Ventilated Balcony</span>
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};
