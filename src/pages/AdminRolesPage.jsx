import React, { useState, useEffect } from 'react';
import { ShieldCheck, UserPlus, Users, RefreshCw, Key, CheckCircle, XCircle } from 'lucide-react';
import { api } from '../services/api';

export default function AdminRolesPage() {
  const [admins, setAdmins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: 'branch_manager'
  });

  const loadAdmins = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminUsers();
      if (res.success && res.data?.adminUsers) {
        setAdmins(res.data.adminUsers);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAdmins();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await api.createAdminUser(formData);
      if (res.success) {
        setShowModal(false);
        setFormData({ name: '', email: '', password: '', role: 'branch_manager' });
        await loadAdmins();
      }
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  };

  const rolesDescription = [
    { role: 'super_admin', title: 'Super Administrator', desc: 'Full unrestricted access to all branches, financials, ZATCA tax reports, settings, and staff' },
    { role: 'branch_manager', title: 'Branch Manager', desc: 'Manage specific branch waitlists, live orders, branch Google review links, and local menu availability' },
    { role: 'support_agent', title: 'Customer Support Agent', desc: 'Handle customer complaints, respond to inquiries, review feedback, and issue goodwill vouchers' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Admin Roles & Permissions</h2>
          <p className="text-xs text-gray-400">Manage administrator accounts, assign role permissions, and protect operational integrity</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={loadAdmins}
            className="flex items-center gap-2 px-3 py-2 bg-[#202026] hover:bg-[#282830] text-gray-300 rounded-xl text-xs font-semibold transition"
          >
            <RefreshCw size={14} className={loading ? 'animate-spin' : ''} />
            Refresh
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-4 py-2 bg-brand-red hover:bg-red-700 text-white rounded-xl text-xs font-bold transition shadow-lg shadow-brand-red/20"
          >
            <UserPlus size={16} />
            Add Staff Member
          </button>
        </div>
      </div>

      {/* Role Definitions Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {rolesDescription.map((r) => (
          <div key={r.role} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-4">
            <div className="flex items-center gap-2.5 mb-2">
              <ShieldCheck size={18} className="text-brand-gold" />
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">{r.title}</h4>
            </div>
            <p className="text-[11px] text-gray-400 leading-relaxed">{r.desc}</p>
          </div>
        ))}
      </div>

      {/* Admin Users Table */}
      <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl overflow-hidden shadow-lg">
        <div className="p-4 border-b border-[#26262c] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Users size={16} className="text-gray-400" />
            <h3 className="text-sm font-bold text-white">Authorized Team Members</h3>
          </div>
          <span className="text-xs text-gray-400">{admins.length} Staff Accounts</span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-gray-400">
            <RefreshCw size={24} className="animate-spin text-brand-gold mx-auto mb-2" />
            <span className="text-xs">Loading staff accounts...</span>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#121215] text-gray-400 border-b border-[#26262c]">
                <tr>
                  <th className="py-3 px-4 font-semibold">User</th>
                  <th className="py-3 px-4 font-semibold">Email</th>
                  <th className="py-3 px-4 font-semibold">Role</th>
                  <th className="py-3 px-4 font-semibold">Status</th>
                  <th className="py-3 px-4 font-semibold text-right">Created</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#24242c] text-gray-300">
                {admins.map((u, i) => (
                  <tr key={u._id || i} className="hover:bg-[#1e1e24] transition">
                    <td className="py-3 px-4 font-medium text-white flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full bg-brand-red/20 text-brand-red font-bold flex items-center justify-center text-xs">
                        {u.name?.charAt(0) || 'A'}
                      </div>
                      {u.name}
                    </td>
                    <td className="py-3 px-4 font-mono text-gray-400">{u.email}</td>
                    <td className="py-3 px-4">
                      <span className="bg-[#24242e] text-brand-gold px-2 py-0.5 rounded-md font-semibold text-[10px] border border-[#32323e]">
                        {u.role?.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`inline-flex items-center gap-1 text-[11px] font-semibold ${u.isActive !== false ? 'text-emerald-400' : 'text-gray-500'}`}>
                        {u.isActive !== false ? <CheckCircle size={13} /> : <XCircle size={13} />}
                        {u.isActive !== false ? 'Active' : 'Inactive'}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-right text-gray-500 font-mono text-[11px]">
                      {u.createdAt ? new Date(u.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }) : 'System'}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add Staff Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4">
          <div className="bg-[#18181c] border border-[#2c2c36] rounded-2xl w-full max-w-md p-6 shadow-2xl">
            <h3 className="text-lg font-heading font-bold text-white mb-4">Add Staff Member</h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Tariq Al-Mansoor"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Email Address</label>
                <input
                  type="email"
                  required
                  placeholder="name@californiaburger.sa"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Initial Password</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-gray-300 mb-1">Assigned Role</label>
                <select
                  value={formData.role}
                  onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                  className="w-full bg-[#111114] border border-[#2c2c36] rounded-xl px-3 py-2 text-white text-xs focus:outline-none focus:border-brand-gold"
                >
                  <option value="branch_manager">Branch Manager</option>
                  <option value="support_agent">Customer Support Agent</option>
                  <option value="super_admin">Super Administrator</option>
                </select>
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
                  {submitting ? 'Creating...' : 'Create Account'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
