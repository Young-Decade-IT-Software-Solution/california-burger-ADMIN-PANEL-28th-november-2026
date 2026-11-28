import React from 'react';
import { Bell, Search, Globe, ShieldCheck } from 'lucide-react';

export default function Navbar({ title }) {
  return (
    <header className="h-16 bg-[#141417] border-b border-[#26262c] px-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <h2 className="font-heading font-bold text-xl text-white capitalize">{title}</h2>
        <span className="bg-[#24242c] text-brand-gold text-xs font-semibold px-2.5 py-1 rounded-md border border-[#33333e]">
          SAR (ريال) • 15% VAT Standard
        </span>
      </div>

      <div className="flex items-center gap-4">
        {/* Quick Search */}
        <div className="relative">
          <Search size={16} className="absolute left-3 top-2.5 text-gray-500" />
          <input
            type="text"
            placeholder="Search orders, tickets, items..."
            className="bg-[#1c1c22] border border-[#2b2b35] text-xs text-white pl-9 pr-4 py-2 rounded-xl w-64 focus:outline-none focus:border-brand-red placeholder-gray-500"
          />
        </div>

        {/* ZATCA Phase Compliance Badge */}
        <div className="flex items-center gap-1.5 text-xs text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
          <ShieldCheck size={16} />
          <span className="font-semibold">ZATCA Compliant</span>
        </div>

        {/* Notification Bell */}
        <button className="relative p-2 rounded-xl bg-[#1c1c22] hover:bg-[#282830] text-gray-300">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-brand-red rounded-full"></span>
        </button>
      </div>
    </header>
  );
}
