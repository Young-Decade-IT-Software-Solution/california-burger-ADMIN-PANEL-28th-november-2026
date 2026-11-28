import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Shirt, Plus, PackageCheck } from 'lucide-react';

export default function MerchandisePage() {
  const [items, setItems] = useState([]);

  useEffect(() => {
    api.getMerchandise().then(res => setItems(res.data?.items || []));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Official Merchandise Store</h2>
          <p className="text-xs text-gray-400">Official California Burger apparel, sizes (S, M, L, XL), stock and merchandise orders</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
        {items.map(m => (
          <div key={m._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg">
            <div className="w-10 h-10 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center font-bold mb-3">
              <Shirt size={20} />
            </div>
            <h3 className="font-heading font-bold text-base text-white">{m.nameEn}</h3>
            <div className="mt-3 flex items-center justify-between">
              <span className="text-lg font-bold text-brand-red font-heading">{m.price} SAR</span>
              <span className="text-xs text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md font-semibold">
                {m.stock} in stock
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
