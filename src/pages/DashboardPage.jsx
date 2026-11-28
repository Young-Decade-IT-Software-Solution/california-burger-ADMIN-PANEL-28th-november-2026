import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import {
  UtensilsCrossed, Store, Users, ShoppingCart, MessageSquare,
  Award, Shirt, Gamepad2, ArrowRight
} from 'lucide-react';

export default function DashboardPage({ setActiveTab }) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getDashboard().then(res => {
      if (res.success && res.data) {
        setData(res.data);
      }
      setLoading(false);
    }).catch(() => setLoading(false));
  }, []);

  if (loading) {
    return <div className="p-8 text-gray-400">Loading Dashboard Operations...</div>;
  }

  const stats = data?.stats || {};
  const recentOrders = data?.recentOrders || [];

  const operationalCards = [
    {
      title: 'Branch Locations',
      value: '4 Branches',
      sub: 'Riyadh, Jeddah, Al Khobar',
      icon: Store,
      tab: 'branches',
      color: 'from-blue-500/20 to-blue-600/5',
      border: 'border-blue-500/30',
      text: 'text-blue-400'
    },
    {
      title: 'Live Waitlist Guests',
      value: stats.activeWaitlists ?? 0,
      sub: 'Real-time queue monitoring',
      icon: Users,
      tab: 'waitlist',
      color: 'from-emerald-500/20 to-emerald-600/5',
      border: 'border-emerald-500/30',
      text: 'text-emerald-400'
    },
    {
      title: 'Delivery Orders',
      value: stats.totalOrders ?? 0,
      sub: 'Order tracking & fulfillment',
      icon: ShoppingCart,
      tab: 'orders',
      color: 'from-red-500/20 to-red-600/5',
      border: 'border-brand-red/30',
      text: 'text-brand-red'
    },
    {
      title: 'Customer Complaints',
      value: stats.openComplaints ?? 0,
      sub: 'Awaiting team response',
      icon: MessageSquare,
      tab: 'complaints',
      color: 'from-orange-500/20 to-orange-600/5',
      border: 'border-orange-500/30',
      text: 'text-orange-400'
    },
    {
      title: 'Registered Customers',
      value: stats.totalCustomers ?? 0,
      sub: 'Loyalty Club members',
      icon: Award,
      tab: 'customers',
      color: 'from-amber-500/20 to-amber-600/5',
      border: 'border-amber-500/30',
      text: 'text-amber-400'
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-brand-red via-[#a00c22] to-[#600715] p-6 rounded-2xl shadow-xl flex items-center justify-between text-white">
        <div>
          <span className="bg-black/30 text-brand-gold text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
            Restaurant Operations Live
          </span>
          <h2 className="text-2xl font-heading font-extrabold mt-2">
            The California Burger — Saudi Arabia Multi-Branch Network
          </h2>
          <p className="text-sm text-gray-200 mt-1 max-w-2xl">
            Live operational management for branches across Saudi Arabia. Real-time digital waitlist, product menu catalogue, customer care, online delivery orders, merchandise store, and loyalty rewards.
          </p>
        </div>
        <div className="hidden lg:flex gap-3">
          <button
            onClick={() => setActiveTab('waitlist')}
            className="bg-white text-brand-red font-bold px-4 py-2.5 rounded-xl shadow hover:bg-gray-100 transition text-sm"
          >
            Manage Waitlist
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className="bg-black/40 text-white font-bold px-4 py-2.5 rounded-xl border border-white/20 hover:bg-black/60 transition text-sm"
          >
            Live Delivery Board
          </button>
        </div>
      </div>

      {/* Operational Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {operationalCards.map((card, i) => {
          const Icon = card.icon;
          return (
            <div
              key={i}
              onClick={() => setActiveTab(card.tab)}
              className={`bg-[#18181c] border ${card.border} p-5 rounded-2xl relative overflow-hidden shadow-lg cursor-pointer hover:border-brand-red/60 transition`}
            >
              <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${card.color} flex items-center justify-center ${card.text} mb-3`}>
                <Icon size={20} />
              </div>
              <p className="text-xs text-gray-400 font-medium">{card.title}</p>
              <h3 className="text-2xl font-bold font-heading text-white mt-1">{card.value}</h3>
              <p className="text-[11px] text-gray-500 mt-1">{card.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Feature Navigation Quick Access */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div
          onClick={() => setActiveTab('menu')}
          className="bg-[#18181c] border border-[#2a2a32] p-4 rounded-xl flex items-center justify-between cursor-pointer hover:border-brand-red/40 transition"
        >
          <div className="flex items-center gap-3">
            <UtensilsCrossed size={20} className="text-brand-red" />
            <div>
              <p className="text-sm font-bold text-white">Product Menu</p>
              <p className="text-xs text-gray-400">Manage categories, options & pricing</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-gray-500" />
        </div>

        <div
          onClick={() => setActiveTab('merchandise')}
          className="bg-[#18181c] border border-[#2a2a32] p-4 rounded-xl flex items-center justify-between cursor-pointer hover:border-brand-red/40 transition"
        >
          <div className="flex items-center gap-3">
            <Shirt size={20} className="text-brand-gold" />
            <div>
              <p className="text-sm font-bold text-white">Merchandise Store</p>
              <p className="text-xs text-gray-400">Official apparel and accessories</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-gray-500" />
        </div>

        <div
          onClick={() => setActiveTab('games')}
          className="bg-[#18181c] border border-[#2a2a32] p-4 rounded-xl flex items-center justify-between cursor-pointer hover:border-brand-red/40 transition"
        >
          <div className="flex items-center gap-3">
            <Gamepad2 size={20} className="text-emerald-400" />
            <div>
              <p className="text-sm font-bold text-white">Interactive Waiting Games</p>
              <p className="text-xs text-gray-400">Configure games and reward rules</p>
            </div>
          </div>
          <ArrowRight size={16} className="text-gray-500" />
        </div>
      </div>

      {/* Recent Delivery Orders */}
      <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="font-heading font-bold text-lg text-white">Recent Customer Delivery Orders</h3>
            <p className="text-xs text-gray-400">Real-time delivery order placement and fulfillment status</p>
          </div>
          <button
            onClick={() => setActiveTab('orders')}
            className="text-xs text-brand-red hover:underline font-semibold"
          >
            View All Orders &rarr;
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-[#26262e] text-gray-400 text-xs uppercase tracking-wider">
                <th className="py-3 px-4">Order #</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Branch</th>
                <th className="py-3 px-4">Amount (SAR)</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Date / Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#22222a]">
              {recentOrders.length === 0 ? (
                <tr>
                  <td colSpan={6} className="py-8 text-center text-gray-500 text-sm">
                    No delivery orders yet. Orders placed via the mobile app will appear here in real time.
                  </td>
                </tr>
              ) : (
                recentOrders.map((ord) => (
                  <tr key={ord._id} className="hover:bg-[#1f1f26] transition">
                    <td className="py-3 px-4 font-mono font-bold text-brand-red">{ord.orderNumber}</td>
                    <td className="py-3 px-4 text-white font-medium">{ord.customerName || ord.user?.name || 'Customer'}</td>
                    <td className="py-3 px-4 text-gray-300">{ord.branchName || ord.branch?.nameEn || 'Branch'}</td>
                    <td className="py-3 px-4 font-bold text-white">{Number(ord.totalAmount || 0).toFixed(2)} SAR</td>
                    <td className="py-3 px-4">
                      <span className="bg-amber-500/10 text-amber-400 text-xs px-2.5 py-1 rounded-full font-semibold border border-amber-500/20 capitalize">
                        {String(ord.orderStatus || 'received').replace('_', ' ')}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-400 text-xs">
                      {ord.createdAt ? new Date(ord.createdAt).toLocaleString() : 'Recent'}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
