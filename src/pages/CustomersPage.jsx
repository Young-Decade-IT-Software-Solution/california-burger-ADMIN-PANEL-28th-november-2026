import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Award, ShieldAlert, CheckCircle } from 'lucide-react';

export default function CustomersPage() {
  const [customers, setCustomers] = useState([]);

  useEffect(() => {
    api.getCustomers().then(res => setCustomers(res.data?.customers || []));
  }, []);

  const toggleStatus = (id) => {
    setCustomers(customers.map(c => c._id === id ? { ...c, isBlocked: !c.isBlocked } : c));
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Customer Accounts & Profiles</h2>
        <p className="text-xs text-gray-400">Customer registered profiles in Saudi Arabia, loyalty tiers, points and account status</p>
      </div>

      <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#26262e] text-gray-400 text-xs uppercase tracking-wider bg-[#141417]">
              <th className="py-3 px-4">Customer Name</th>
              <th className="py-3 px-4">Saudi Phone Number</th>
              <th className="py-3 px-4">Loyalty Tier</th>
              <th className="py-3 px-4">Points Balance</th>
              <th className="py-3 px-4">Status</th>
              <th className="py-3 px-4 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#22222a]">
            {customers.map((c) => (
              <tr key={c._id} className="hover:bg-[#1f1f26] transition">
                <td className="py-3.5 px-4 font-semibold text-white">{c.name}</td>
                <td className="py-3.5 px-4 font-mono text-gray-300 text-xs">{c.phone}</td>
                <td className="py-3.5 px-4">
                  <span className="bg-brand-gold/15 text-brand-gold border border-brand-gold/30 text-xs font-bold px-2.5 py-0.5 rounded-full uppercase">
                    {c.tier}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-bold text-brand-red">{c.loyaltyPoints} pts</td>
                <td className="py-3.5 px-4">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                    c.isBlocked ? 'bg-red-500/20 text-red-400' : 'bg-emerald-500/20 text-emerald-400'
                  }`}>
                    {c.isBlocked ? 'Suspended' : 'Active'}
                  </span>
                </td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => toggleStatus(c._id)}
                    className="text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#333340] hover:bg-[#252530] text-gray-300 transition"
                  >
                    {c.isBlocked ? 'Activate' : 'Suspend'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
