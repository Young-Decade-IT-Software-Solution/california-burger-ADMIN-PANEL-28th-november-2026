import React, { useState } from 'react';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { api } from '../services/api';

export default function LoginPage({ onLoginSuccess }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !password) {
      setError('Please enter both email and password.');
      return;
    }

    setLoading(true);
    try {
      const res = await api.login(email.trim(), password);
      if (res.success && res.data?.token) {
        onLoginSuccess(res.data.admin, res.data.token);
      } else {
        setError(res.message || 'Invalid administrator credentials. Access denied.');
      }
    } catch (err) {
      setError(err.message || 'Authentication service unreachable.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0d0f] flex items-center justify-center p-4 selection:bg-brand-red selection:text-white">
      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <div className="inline-flex rounded-2xl bg-white p-2.5 shadow-xl shadow-black/40 mb-4 animate-fade-in">
            <img
              src="/california-burger-logo.png"
              alt="The California Burger"
              className="h-16 w-auto object-contain"
            />
          </div>
          <h1 className="font-heading font-extrabold text-2xl text-white tracking-tight">
            THE CALIFORNIA BURGER
          </h1>
          <p className="text-xs text-brand-gold uppercase tracking-wider font-semibold mt-1">
            Saudi Arabia Portal • Administrator Login
          </p>
        </div>

        {/* Login Card */}
        <div className="bg-[#141417] border border-[#26262c] rounded-2xl p-8 shadow-2xl shadow-black/80">
          <div className="flex items-center gap-2 mb-6 pb-4 border-b border-[#26262c]">
            <ShieldCheck size={20} className="text-brand-red" />
            <span className="text-sm font-semibold text-white">Authorized Access Only</span>
          </div>

          {error && (
            <div className="mb-6 p-3.5 bg-red-500/10 border border-red-500/30 rounded-xl flex items-start gap-2.5 text-xs text-red-400">
              <AlertCircle size={16} className="shrink-0 mt-0.5" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Admin Email Address
              </label>
              <div className="relative">
                <Mail size={16} className="absolute left-3.5 top-3.5 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="dev@youngdecade.com"
                  className="w-full bg-[#1b1b20] border border-[#2e2e38] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition"
                  disabled={loading}
                  autoComplete="email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                Password
              </label>
              <div className="relative">
                <Lock size={16} className="absolute left-3.5 top-3.5 text-gray-500" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#1b1b20] border border-[#2e2e38] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-brand-red focus:ring-1 focus:ring-brand-red transition"
                  disabled={loading}
                  autoComplete="current-password"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 bg-brand-red hover:bg-brand-darkRed text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-brand-red/30 flex items-center justify-center gap-2 text-sm transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span>Verifying Credentials...</span>
              ) : (
                <>
                  <span>Sign In to Dashboard</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-[#26262c] text-center">
            <p className="text-[11px] text-gray-500">
              The California Burger Management Portal • Kingdom of Saudi Arabia
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
