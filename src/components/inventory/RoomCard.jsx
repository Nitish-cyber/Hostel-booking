import React from 'react';
import { Bed, User, ShieldAlert, Wrench, CheckCircle } from 'lucide-react';
import { StatusBadge } from '../common/StatusBadge';

export const BedCard = ({ bed, onSelect }) => {
  const getBedStatusStyle = (status) => {
    switch (status) {
      case 'Occupied':
        return 'bg-blue-50/80 border-blue-200 text-blue-900 ring-1 ring-blue-500/20';
      case 'Available':
        return 'bg-emerald-50/80 border-emerald-200 text-emerald-900 ring-1 ring-emerald-500/20';
      case 'Reserved':
        return 'bg-purple-50/80 border-purple-200 text-purple-900 ring-1 ring-purple-500/20';
      case 'Maintenance':
        return 'bg-rose-50/80 border-rose-200 text-rose-900 ring-1 ring-rose-500/20';
      default:
        return 'bg-slate-50 border-slate-200 text-slate-700';
    }
  };

  const getBedIcon = (status) => {
    switch (status) {
      case 'Occupied': return <User className="w-3.5 h-3.5 text-blue-600" />;
      case 'Available': return <CheckCircle className="w-3.5 h-3.5 text-emerald-600" />;
      case 'Reserved': return <ShieldAlert className="w-3.5 h-3.5 text-purple-600" />;
      case 'Maintenance': return <Wrench className="w-3.5 h-3.5 text-rose-600" />;
      default: return <Bed className="w-3.5 h-3.5 text-slate-500" />;
    }
  };

  return (
    <div
      onClick={() => onSelect && onSelect(bed)}
      className={`p-2.5 rounded-lg border flex flex-col justify-between text-xs transition-all ${getBedStatusStyle(
        bed.status
      )} ${onSelect ? 'cursor-pointer hover:shadow-xs hover:scale-[1.02]' : ''}`}
    >
      <div className="flex items-center justify-between gap-1 mb-1.5">
        <span className="font-bold flex items-center gap-1">
          {getBedIcon(bed.status)}
          {bed.bedNumber}
        </span>
        <span className="text-[10px] font-semibold uppercase">{bed.status}</span>
      </div>

      {bed.allocatedStudent ? (
        <div className="mt-1 pt-1 border-t border-blue-200/60">
          <p className="font-bold truncate text-slate-900">{bed.allocatedStudent.name}</p>
          <p className="text-[10px] text-slate-600 truncate">{bed.allocatedStudent.programme || bed.allocatedStudent.rollNo}</p>
        </div>
      ) : (
        <p className="text-[11px] text-slate-500 italic">
          {bed.status === 'Available' ? 'Ready for allocation' : bed.status}
        </p>
      )}
    </div>
  );
};

export const RoomCard = ({ room, onSelectRoom, onSelectBed }) => {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-card hover:border-brand-300 transition-all flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-2 mb-2">
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-sm text-slate-900 font-mono">
                {room.roomNumber}
              </h4>
              <span className="text-[11px] font-medium text-slate-500">{room.type}</span>
            </div>
            <p className="text-[11px] text-slate-500">Floor {room.floor} • {room.blockName}</p>
          </div>

          <StatusBadge status={room.status} size="xs" />
        </div>

        {/* Capacity / Available Counters */}
        <div className="flex items-center justify-between text-xs py-1.5 px-2.5 bg-slate-50 rounded-md my-2.5 font-medium text-slate-600">
          <span>Capacity: <strong className="text-slate-900">{room.capacity}</strong></span>
          <span>Occupied: <strong className="text-blue-700">{room.occupied}</strong></span>
          <span>Available: <strong className="text-emerald-700">{room.available}</strong></span>
        </div>

        {/* Bed Grid Visualizer */}
        <div className="grid grid-cols-2 gap-2 mt-3">
          {room.beds?.map((bed) => (
            <BedCard key={bed.bedId} bed={bed} onSelect={onSelectBed} />
          ))}
        </div>
      </div>

      <div className="mt-4 pt-2.5 border-t border-slate-100 flex items-center justify-between text-xs">
        <span className="text-[11px] text-slate-400">
          {room.amenities?.slice(0, 2).join(' • ')}
        </span>
        <button
          onClick={() => onSelectRoom && onSelectRoom(room)}
          className="text-brand-600 hover:text-brand-800 font-semibold text-xs"
        >
          Details
        </button>
      </div>
    </div>
  );
};
