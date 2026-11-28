import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Settings, Save, CheckCircle } from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    companyNameEn: 'The California Burger LLC',
    companyNameAr: 'شركة ذا كاليفورنيا برجر ذ.م.م',
    defaultCurrency: 'SAR',
    standardDeliveryFee: 15,
    supportPhone: '+966920000123',
    supportEmail: 'care@californiaburger.sa'
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    api.getSettings().then(res => {
      if (res.data?.settings) setSettings(res.data.settings);
    });
  }, []);

  const handleSave = (e) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 2500);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Application Settings (Saudi Arabia)</h2>
        <p className="text-xs text-gray-400">Configure restaurant legal profile, currency, delivery parameters and customer care contact details</p>
      </div>

      <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-6 max-w-2xl shadow-lg">
        <form onSubmit={handleSave} className="space-y-4 text-xs">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-300 block mb-1">Company Legal Name (English)</label>
              <input
                type="text"
                value={settings.companyNameEn}
                onChange={e => setSettings({...settings, companyNameEn: e.target.value})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
              />
            </div>
            <div>
              <label className="text-gray-300 block mb-1">Company Legal Name (Arabic)</label>
              <input
                type="text"
                value={settings.companyNameAr}
                onChange={e => setSettings({...settings, companyNameAr: e.target.value})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red font-sans text-right"
                dir="rtl"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-300 block mb-1">Standard Delivery Fee (SAR)</label>
              <input
                type="number"
                value={settings.standardDeliveryFee}
                onChange={e => setSettings({...settings, standardDeliveryFee: Number(e.target.value)})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
              />
            </div>
            <div>
              <label className="text-gray-300 block mb-1">Default Currency</label>
              <input
                type="text"
                value={settings.defaultCurrency}
                disabled
                className="w-full bg-[#18181f] border border-[#2a2a32] p-2.5 rounded-xl text-gray-400 cursor-not-allowed"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-300 block mb-1">Customer Care Phone</label>
              <input
                type="text"
                value={settings.supportPhone}
                onChange={e => setSettings({...settings, supportPhone: e.target.value})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red font-mono"
              />
            </div>
            <div>
              <label className="text-gray-300 block mb-1">Customer Care Email</label>
              <input
                type="email"
                value={settings.supportEmail}
                onChange={e => setSettings({...settings, supportEmail: e.target.value})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red font-mono"
              />
            </div>
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-[#26262e]">
            {saved && (
              <span className="text-emerald-400 flex items-center gap-1.5 text-xs font-semibold">
                <CheckCircle size={14} /> Settings updated successfully
              </span>
            )}
            <button
              type="submit"
              className="ml-auto bg-brand-red hover:bg-brand-darkRed text-white font-bold py-2 px-5 rounded-xl flex items-center gap-1.5 transition text-xs shadow-lg shadow-brand-red/20"
            >
              <Save size={14} /> Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
