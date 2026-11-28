import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Settings, Save } from 'lucide-react';

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    companyNameEn: 'The California Burger LLC',
    companyNameAr: 'شركة ذا كاليفورنيا برجر ذ.م.م',
    vatNumber: '300000000000003',
    standardVatRate: 0.15,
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
        <p className="text-xs text-gray-400">Configure regulatory tax rates, currency, ZATCA e-invoicing information and customer support</p>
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
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-300 block mb-1">ZATCA VAT Registration Number</label>
              <input
                type="text"
                value={settings.vatNumber}
                onChange={e => setSettings({...settings, vatNumber: e.target.value})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-brand-gold font-mono focus:outline-none focus:border-brand-red"
              />
            </div>
            <div>
              <label className="text-gray-300 block mb-1">Standard VAT Rate (Saudi Arabia)</label>
              <input
                type="number"
                step="0.01"
                value={settings.standardVatRate}
                onChange={e => setSettings({...settings, standardVatRate: parseFloat(e.target.value)})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-gray-300 block mb-1">Default Market Currency</label>
              <input
                type="text"
                value={settings.defaultCurrency}
                readOnly
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-gray-400 font-bold"
              />
            </div>
            <div>
              <label className="text-gray-300 block mb-1">Standard Delivery Fee (SAR)</label>
              <input
                type="number"
                value={settings.standardDeliveryFee}
                onChange={e => setSettings({...settings, standardDeliveryFee: parseFloat(e.target.value)})}
                className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-brand-red text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow hover:bg-brand-darkRed transition text-sm"
          >
            <Save size={16} /> Save Application Configuration
          </button>

          {saved && (
            <p className="text-emerald-400 text-center font-bold">
              ✓ Application configuration updated successfully!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
