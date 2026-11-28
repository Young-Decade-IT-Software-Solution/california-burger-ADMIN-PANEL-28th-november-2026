import React, { useState, useEffect } from 'react';
import { Gamepad2, Award, Zap, RefreshCw, Edit3, Check, X } from 'lucide-react';
import { api } from '../services/api';

export default function GamesPage() {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingGame, setEditingGame] = useState(null);
  const [editForm, setEditForm] = useState({ minScoreForReward: 50, rewardPoints: 20, maxPlaysPerDay: 5, isActive: true });
  const [saving, setSaving] = useState(false);

  const loadGames = async () => {
    setLoading(true);
    try {
      const res = await api.getGames();
      if (res.success && res.data?.games) {
        setGames(res.data.games);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGames();
  }, []);

  const startEdit = (game) => {
    setEditingGame(game);
    setEditForm({
      minScoreForReward: game.minScoreForReward || 50,
      rewardPoints: game.rewardPoints || 20,
      maxPlaysPerDay: game.maxPlaysPerDay || 5,
      isActive: game.isActive !== false
    });
  };

  const saveEdit = async (e) => {
    e.preventDefault();
    if (!editingGame) return;
    setSaving(true);
    try {
      const res = await api.updateGame(editingGame._id, editForm);
      if (res.success) {
        setEditingGame(null);
        await loadGames();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Interactive Games While Waiting</h2>
          <p className="text-xs text-gray-400">Configure mini-games that entertain waiting guests and automatically deposit loyalty points or vouchers</p>
        </div>
        <button
          onClick={loadGames}
          className="flex items-center gap-2 px-3 py-2 bg-[#202026] hover:bg-[#282830] text-gray-300 rounded-xl text-xs font-semibold transition"
        >
          <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
          Refresh
        </button>
      </div>

      {loading ? (
        <div className="flex items-center justify-center py-24 text-gray-400">
          <RefreshCw size={24} className="animate-spin text-brand-gold mr-3" />
          <span>Loading interactive games configuration...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {games.map((g) => (
            <div key={g._id || g.gameId} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-6 shadow-lg flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-red/15 text-brand-red flex items-center justify-center font-bold text-2xl">
                    🍔
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${
                      g.isActive !== false ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' : 'bg-gray-500/10 text-gray-400 border-gray-500/30'
                    }`}>
                      {g.isActive !== false ? 'Active' : 'Disabled'}
                    </span>
                    <button
                      onClick={() => startEdit(g)}
                      className="p-1.5 hover:bg-[#262630] text-gray-400 hover:text-white rounded-lg transition"
                      title="Edit Game Rules"
                    >
                      <Edit3 size={15} />
                    </button>
                  </div>
                </div>

                <h3 className="font-heading font-bold text-lg text-white">{g.titleEn}</h3>
                <p className="text-xs text-brand-gold mt-0.5 font-arabic" dir="rtl">{g.titleAr}</p>
                {g.descriptionEn && (
                  <p className="text-xs text-gray-400 mt-2">{g.descriptionEn}</p>
                )}

                <div className="mt-5 space-y-2 text-xs text-gray-300">
                  <div className="flex justify-between py-1.5 border-b border-[#24242c]">
                    <span className="text-gray-400">Minimum Score to Win:</span>
                    <strong className="text-white">{g.minScoreForReward} points</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#24242c]">
                    <span className="text-gray-400">Loyalty Points Awarded:</span>
                    <strong className="text-brand-gold">+{g.rewardPoints} Points</strong>
                  </div>
                  <div className="flex justify-between py-1.5 border-b border-[#24242c]">
                    <span className="text-gray-400">Daily Anti-Exploit Limit:</span>
                    <span className="text-gray-300">{g.maxPlaysPerDay} plays / day / user</span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-gray-400">Game Identifier:</span>
                    <code className="text-gray-400 bg-[#111114] px-1.5 py-0.5 rounded">{g.gameId}</code>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Edit Game Modal */}
      {editingGame && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#18181c] border border-[#2c2c36] rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-lg font-heading font-bold text-white mb-2">Edit Game Rules</h3>
            <p className="text-xs text-gray-400 mb-4">{editingGame.titleEn}</p>
            <form onSubmit={saveEdit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Minimum Score to Win</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={editForm.minScoreForReward}
                  onChange={(e) => setEditForm({ ...editForm, minScoreForReward: Number(e.target.value) })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Loyalty Points Awarded</label>
                <input
                  type="number"
                  min="0"
                  required
                  value={editForm.rewardPoints}
                  onChange={(e) => setEditForm({ ...editForm, rewardPoints: Number(e.target.value) })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Max Plays Per Day</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={editForm.maxPlaysPerDay}
                  onChange={(e) => setEditForm({ ...editForm, maxPlaysPerDay: Number(e.target.value) })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div className="flex items-center gap-2 pt-2">
                <input
                  type="checkbox"
                  id="isActiveToggle"
                  checked={editForm.isActive}
                  onChange={(e) => setEditForm({ ...editForm, isActive: e.target.checked })}
                  className="rounded text-brand-red focus:ring-brand-red"
                />
                <label htmlFor="isActiveToggle" className="text-xs text-gray-300">Enable this game in mobile app</label>
              </div>

              <div className="flex justify-end gap-3 mt-6 pt-3 border-t border-[#262630]">
                <button
                  type="button"
                  onClick={() => setEditingGame(null)}
                  className="px-4 py-2 bg-[#262630] text-gray-300 rounded-xl text-xs font-semibold hover:bg-[#30303c] transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-5 py-2 bg-brand-red text-white rounded-xl text-xs font-bold hover:bg-red-700 transition"
                >
                  {saving ? 'Saving...' : 'Update Rules'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
