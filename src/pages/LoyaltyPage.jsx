import React, { useState, useEffect } from 'react';
import { Award, Gift, Plus, CheckCircle, RefreshCw, AlertCircle } from 'lucide-react';
import { api } from '../services/api';

export default function LoyaltyPage() {
  const [rewards, setRewards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    titleEn: '',
    titleAr: '',
    pointsRequired: 200,
    rewardType: 'free_product',
    discountAmount: 0
  });

  const loadRewards = async () => {
    setLoading(true);
    try {
      const res = await api.getRewards();
      if (res.success && res.data?.rewards) {
        setRewards(res.data.rewards);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRewards();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.createReward(formData);
      if (res.success) {
        setShowModal(false);
        setFormData({ titleEn: '', titleAr: '', pointsRequired: 200, rewardType: 'free_product', discountAmount: 0 });
        await loadRewards();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Loyalty Points and Rewards Catalogue</h2>
          <p className="text-xs text-gray-400">Transaction-safe points accumulation (1 SAR spent = 1 pt) and redemption rewards</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadRewards}
            className="flex items-center gap-2 px-3 py-2 bg-[#202026] hover:bg-[#282830] text-gray-300 rounded-xl text-xs font-semibold transition"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-red hover:bg-red-700 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-brand-red/20"
          >
            <Plus size={16} />
            Add Reward
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-gray-400">
          <RefreshCw size={24} className="animate-spin text-brand-gold mr-3" />
          <span>Loading loyalty rewards catalogue...</span>
        </div>
      ) : rewards.length === 0 ? (
        <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-12 text-center">
          <Award size={36} className="mx-auto text-gray-500 mb-3" />
          <h3 className="text-white font-bold text-base">No Loyalty Rewards Available</h3>
          <p className="text-xs text-gray-400 mt-1">Create your first redemption reward to engage customers.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {rewards.map((r, idx) => (
            <div key={r._id || idx} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <div className="w-10 h-10 rounded-xl bg-brand-gold/15 text-brand-gold flex items-center justify-center font-bold">
                    <Gift size={20} />
                  </div>
                  <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                    r.isActive !== false ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-gray-500/10 text-gray-400 border-gray-500/30'
                  }`}>
                    {r.isActive !== false ? 'Active' : 'Inactive'}
                  </span>
                </div>
                <h3 className="font-heading font-bold text-base text-white">{r.titleEn}</h3>
                <p className="text-xs text-brand-gold mt-0.5 font-arabic" dir="rtl">{r.titleAr}</p>
                {r.descriptionEn && (
                  <p className="text-xs text-gray-400 mt-2">{r.descriptionEn}</p>
                )}
              </div>
              <div className="mt-4 pt-3 border-t border-[#25252e] flex items-center justify-between">
                <span className="font-bold text-brand-red text-base">{r.pointsRequired || r.points} Points</span>
                <span className="text-xs text-gray-400 capitalize">{r.rewardType?.replace('_', ' ') || 'Free Item'}</span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Add Reward Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#18181c] border border-[#2c2c36] rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-lg font-heading font-bold text-white mb-4">Create New Loyalty Reward</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Title (English)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Free Classic Cheeseburger"
                  value={formData.titleEn}
                  onChange={(e) => setFormData({ ...formData, titleEn: e.target.value })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Title (Arabic)</label>
                <input
                  type="text"
                  required
                  dir="rtl"
                  placeholder="مثال: برجر تشيز كلاسيك مجاني"
                  value={formData.titleAr}
                  onChange={(e) => setFormData({ ...formData, titleAr: e.target.value })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs font-arabic focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Points Cost</label>
                  <input
                    type="number"
                    min="10"
                    required
                    value={formData.pointsRequired}
                    onChange={(e) => setFormData({ ...formData, pointsRequired: Number(e.target.value) })}
                    className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-300 mb-1">Reward Type</label>
                  <select
                    value={formData.rewardType}
                    onChange={(e) => setFormData({ ...formData, rewardType: e.target.value })}
                    className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                  >
                    <option value="free_product">Free Product</option>
                    <option value="discount_voucher">Discount Voucher</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-3 border-t border-[#262630]">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 bg-[#262630] text-gray-300 rounded-xl text-xs font-semibold hover:bg-[#30303c] transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-brand-red text-white rounded-xl text-xs font-bold hover:bg-red-700 transition"
                >
                  {submitting ? 'Saving...' : 'Save Reward'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
