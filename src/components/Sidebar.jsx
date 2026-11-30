import React from 'react';
import {
  LayoutDashboard, UtensilsCrossed, Store, UsersRound, MessageSquareWarning,
  Star, ShoppingBag, Award, Shirt, Gamepad2, Settings, LogOut, Globe
} from 'lucide-react';

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'menu', label: 'Product Menu', icon: UtensilsCrossed },
  { id: 'branches', label: 'Branch Locations', icon: Store },
  { id: 'waitlist', label: 'Digital Waitlist', icon: UsersRound, badge: 'Live' },
  { id: 'complaints', label: 'Customer Complaints', icon: MessageSquareWarning, badgeAlert: true },
  { id: 'reviews', label: 'Google Review Links', icon: Star },
  { id: 'orders', label: 'Delivery Orders', icon: ShoppingBag },
  { id: 'customers', label: 'Customer Accounts', icon: UsersRound },
  { id: 'loyalty', label: 'Loyalty & Rewards', icon: Award },
  { id: 'merchandise', label: 'Merchandise Store', icon: Shirt },
  { id: 'games', label: 'Interactive Games', icon: Gamepad2 },
  { id: 'content', label: 'Bilingual Content (EN/AR)', icon: Globe },
  { id: 'settings', label: 'Application Settings', icon: Settings },
];

export default function Sidebar({ activeTab, setActiveTab, onLogout, adminUser }) {
  const adminEmail = adminUser?.email || 'dev@youngdecade.com';
  const adminName = adminUser?.name || 'Super Administrator';

  return (
    <aside className="w-64 bg-[#141417] border-r border-[#26262c] flex flex-col h-screen select-none shrink-0">
      {/* Brand Logo Header */}
      <div className="p-5 border-b border-[#26262c] flex items-center gap-3">
        <div className="rounded-xl bg-white px-2 py-1.5 shadow-lg shadow-black/30 shrink-0">
          <img
            src="/california-burger-logo.png"
            alt="The California Burger"
            className="h-8 w-auto object-contain"
          />
        </div>
        <div className="min-w-0">
          <h1 className="font-heading font-extrabold text-base tracking-tight text-white">
            THE CALIFORNIA BURGER
          </h1>
          <p className="text-[10px] text-brand-gold uppercase tracking-wider font-semibold">
            Saudi Arabia Portal (KSA)
          </p>
        </div>
      </div>

      {/* Navigation List */}
      <div className="flex-1 overflow-y-auto py-3 px-3 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all ${
                isActive
                  ? 'bg-brand-red text-white shadow-md shadow-brand-red/20 font-semibold'
                  : 'text-gray-400 hover:text-white hover:bg-[#1f1f25]'
              }`}
            >
              <div className="flex items-center gap-3">
                <Icon size={18} className={isActive ? 'text-white' : 'text-gray-400'} />
                <span>{item.label}</span>
              </div>
              {item.badge && (
                <span className="bg-emerald-500/20 text-emerald-400 text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-emerald-500/30">
                  {item.badge}
                </span>
              )}
              {item.badgeAlert && (
                <span className="bg-brand-red/20 text-brand-red text-[10px] font-bold px-1.5 py-0.5 rounded-full border border-brand-red/30">
                  New
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Footer Profile & Logout */}
      <div className="p-4 border-t border-[#26262c] bg-[#111114]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5 min-w-0 pr-2">
            <div className="w-8 h-8 rounded-full bg-brand-amber text-black font-bold flex items-center justify-center text-xs shrink-0">
              SA
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{adminName}</p>
              <p className="text-[10px] text-gray-400 truncate" title={adminEmail}>{adminEmail}</p>
            </div>
          </div>
          <button
            onClick={onLogout}
            className="text-gray-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-[#1f1f26] transition shrink-0"
            title="Sign Out"
            aria-label="Sign Out"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  );
}
