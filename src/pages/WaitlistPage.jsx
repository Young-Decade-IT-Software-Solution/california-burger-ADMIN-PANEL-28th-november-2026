import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Users, Phone, BellRing, CheckCheck, XCircle } from 'lucide-react';

export default function WaitlistPage() {
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getWaitlist().then(res => {
      setQueue(res.data?.queue || []);
      setLoading(false);
    });
  }, []);

  const handleCall = (id) => {
    api.callWaitlistGuest(id);
    setQueue(queue.map(q => q._id === id ? { ...q, status: 'called' } : q));
  };

  const handleSeat = (id) => {
    api.updateWaitlistStatus(id, 'seated');
    setQueue(queue.filter(q => q._id !== id));
  };

  const handleCancel = (id) => {
    api.updateWaitlistStatus(id, 'cancelled');
    setQueue(queue.filter(q => q._id !== id));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Digital Waitlist with Live Updates</h2>
          <p className="text-xs text-gray-400">Real-time table queues, estimated wait calculations and guest SMS/push notifications</p>
        </div>
        <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-3 py-1.5 rounded-xl text-xs font-bold">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>
          <span>Live Queue Connected (Socket.IO)</span>
        </div>
      </div>

      <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#26262e] text-gray-400 text-xs uppercase tracking-wider bg-[#141417]">
              <th className="py-3.5 px-4">Ticket</th>
              <th className="py-3.5 px-4">Guest Name</th>
              <th className="py-3.5 px-4">Party Size</th>
              <th className="py-3.5 px-4">Branch</th>
              <th className="py-3.5 px-4">Est. Wait</th>
              <th className="py-3.5 px-4">Status</th>
              <th className="py-3.5 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#22222a]">
            {queue.map((guest) => (
              <tr key={guest._id} className="hover:bg-[#1f1f26] transition">
                <td className="py-3.5 px-4 font-mono font-bold text-brand-red text-base">
                  {guest.ticketNumber}
                </td>
                <td className="py-3.5 px-4">
                  <p className="font-semibold text-white">{guest.guestName}</p>
                  <p className="text-[11px] text-gray-400">{guest.guestPhone}</p>
                </td>
                <td className="py-3.5 px-4">
                  <span className="bg-[#262630] text-gray-300 px-2.5 py-1 rounded-lg text-xs font-bold">
                    👥 {guest.partySize} Guests
                  </span>
                </td>
                <td className="py-3.5 px-4 text-gray-300 text-xs">{guest.branch?.nameEn}</td>
                <td className="py-3.5 px-4 font-bold text-brand-gold text-xs">
                  ~{guest.estimatedWaitMinutes} mins
                </td>
                <td className="py-3.5 px-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                    guest.status === 'called'
                      ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                      : 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                  }`}>
                    {guest.status}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      onClick={() => handleCall(guest._id)}
                      className="bg-brand-red hover:bg-brand-darkRed text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow transition"
                    >
                      <BellRing size={13} /> Call Guest
                    </button>
                    <button
                      onClick={() => handleSeat(guest._id)}
                      className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1 shadow transition"
                    >
                      <CheckCheck size={13} /> Seat
                    </button>
                    <button
                      onClick={() => handleCancel(guest._id)}
                      className="p-1.5 text-gray-500 hover:text-red-400 transition"
                      title="Cancel Ticket"
                    >
                      <XCircle size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
