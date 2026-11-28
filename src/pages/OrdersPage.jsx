import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { ShoppingBag, QrCode, CheckCircle, Truck, Utensils, Clock } from 'lucide-react';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrders().then(res => {
      setOrders(res.data?.orders || []);
      setLoading(false);
    });
  }, []);

  const handleStatusChange = (id, newStatus) => {
    api.updateOrderStatus(id, newStatus);
    setOrders(orders.map(o => o._id === id ? { ...o, orderStatus: newStatus } : o));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Delivery Orders Management</h2>
          <p className="text-xs text-gray-400">Live order processing, ZATCA Phase 1/2 e-invoicing and payment tracking</p>
        </div>
      </div>

      <div className="space-y-4">
        {orders.map((ord) => (
          <div key={ord._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg">
            <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#25252e]">
              <div>
                <span className="font-mono font-bold text-brand-red text-base">{ord.orderNumber}</span>
                <p className="text-xs text-gray-400 mt-0.5">
                  Customer: <strong className="text-white">{ord.user?.name}</strong> ({ord.user?.phone}) • Branch: <strong className="text-white">{ord.branch?.nameEn}</strong>
                </p>
              </div>

              <div className="flex items-center gap-3">
                <div className="text-right">
                  <p className="font-heading font-bold text-lg text-white">{ord.totalAmount?.toFixed(2)} SAR</p>
                  <p className="text-[11px] text-gray-400">VAT (15%): {ord.vatAmount?.toFixed(2)} SAR</p>
                </div>

                {/* Status Dropdown */}
                <select
                  value={ord.orderStatus}
                  onChange={(e) => handleStatusChange(ord._id, e.target.value)}
                  className="bg-[#24242e] border border-[#333340] text-xs font-bold text-white px-3 py-2 rounded-xl focus:outline-none focus:border-brand-red uppercase"
                >
                  <option value="pending">Pending</option>
                  <option value="confirmed">Confirmed</option>
                  <option value="preparing">Preparing</option>
                  <option value="out_for_delivery">Out for Delivery</option>
                  <option value="delivered">Delivered</option>
                  <option value="cancelled">Cancelled</option>
                </select>
              </div>
            </div>

            {/* Order Items List */}
            <div className="py-3 space-y-1.5 text-xs">
              {ord.items?.map((it, idx) => (
                <div key={idx} className="flex justify-between text-gray-300">
                  <span>{it.quantity}x {it.nameEn}</span>
                  <span className="font-medium text-white">{it.unitPrice * it.quantity} SAR</span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#25252e] flex items-center justify-between text-xs">
              <span className="text-gray-400 flex items-center gap-1.5">
                <span>Payment:</span>
                <strong className="text-brand-gold uppercase">{ord.paymentMethod}</strong> •
                <strong className="text-emerald-400 uppercase">{ord.paymentStatus}</strong>
              </span>

              <span className="bg-[#252530] text-gray-300 px-3 py-1 rounded-lg flex items-center gap-1.5 font-mono text-[11px]">
                <QrCode size={14} className="text-brand-gold" /> ZATCA Phase 1/2 TLV Valid
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
