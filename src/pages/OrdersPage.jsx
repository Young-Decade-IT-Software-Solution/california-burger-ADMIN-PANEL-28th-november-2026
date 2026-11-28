import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { ShoppingBag, CheckCircle, Truck, Utensils, Clock, MapPin } from 'lucide-react';

export default function OrdersPage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getOrders().then(res => {
      setOrders(res.data?.orders || []);
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  const handleStatusChange = (id, newStatus) => {
    api.updateOrderStatus(id, newStatus);
    setOrders(orders.map(o => o._id === id ? { ...o, orderStatus: newStatus } : o));
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Online Delivery Orders Management</h2>
          <p className="text-xs text-gray-400">Track and manage customer delivery orders, status progression and branch fulfillment</p>
        </div>
      </div>

      <div className="space-y-4">
        {orders.length === 0 && !loading ? (
          <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-8 text-center text-gray-500">
            No delivery orders found. Customer orders will appear here in real time.
          </div>
        ) : (
          orders.map((ord) => (
            <div key={ord._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-[#25252e]">
                <div>
                  <span className="font-mono font-bold text-brand-red text-base">{ord.orderNumber}</span>
                  <p className="text-xs text-gray-400 mt-0.5">
                    Customer: <strong className="text-white">{ord.user?.name || ord.customerName || 'Customer'}</strong> ({ord.user?.phone || ''}) • Branch: <strong className="text-white">{ord.branch?.nameEn || ord.branchName || 'Branch'}</strong>
                  </p>
                  {ord.deliveryAddress && (
                    <p className="text-[11px] text-gray-400 mt-1 flex items-center gap-1">
                      <MapPin size={12} className="text-brand-gold shrink-0" />
                      <span>{ord.deliveryAddress}</span>
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <p className="font-heading font-bold text-lg text-white">
                      {Number(ord.totalAmount || 0).toFixed(2)} SAR
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Delivery: {Number(ord.deliveryFee || 15).toFixed(2)} SAR
                    </p>
                  </div>

                  {/* Status Dropdown */}
                  <select
                    value={ord.orderStatus || 'received'}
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
                    <span>{it.quantity}x {it.nameEn || it.product?.nameEn || 'Item'}</span>
                    <span className="font-medium text-white">{Number(it.unitPrice || 0) * Number(it.quantity || 1)} SAR</span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#25252e] flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1.5">
                  <Clock size={14} className="text-brand-gold" />
                  <span>Placed: {ord.createdAt ? new Date(ord.createdAt).toLocaleString() : 'Recent'}</span>
                </span>
                <span className="bg-emerald-500/10 text-emerald-400 px-2.5 py-1 rounded-full font-semibold border border-emerald-500/20 capitalize">
                  {String(ord.orderStatus || 'received').replace('_', ' ')}
                </span>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
