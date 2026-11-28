import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Ticket, Plus } from 'lucide-react';

export default function VouchersPage() {
  const [vouchers, setVouchers] = useState([]);

  useEffect(() => {
    api.getVouchers().then(res => setVouchers(res.data?.vouchers || []));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Vouchers & Promo Offers</h2>
        <p className="text-xs text-gray-400">Manage promotional discount codes for delivery orders in Saudi Arabia</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {vouchers.map(v => (
          <div key={v._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono font-bold text-lg text-brand-red bg-brand-red/10 border border-brand-red/30 px-3 py-1 rounded-xl">
                  {v.code}
                </span>
                <span className="text-xs bg-emerald-500/10 text-emerald-400 px-2 py-0.5 rounded-md font-bold">
                  Active
                </span>
              </div>
              <h3 className="font-heading font-bold text-sm text-white mt-2">{v.titleEn}</h3>
              <p className="text-xs text-gray-400">Min Order: {v.minimumOrderAmount} SAR • Redemptions: {v.currentUsageCount}</p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold font-heading text-brand-gold">
                {v.discountType === 'percentage' ? `${v.discountValue}%` : `${v.discountValue} SAR`}
              </span>
              <p className="text-[10px] text-gray-500 uppercase">Discount</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
