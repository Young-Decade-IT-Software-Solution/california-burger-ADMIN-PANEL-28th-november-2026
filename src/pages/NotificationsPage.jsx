import React, { useState } from 'react';
import { Bell, Send } from 'lucide-react';

export default function NotificationsPage() {
  const [titleEn, setTitleEn] = useState('Weekend Special: Double Truffle Smashed!');
  const [titleAr, setTitleAr] = useState('عرض نهاية الأسبوع: دبل ترفل سماش!');
  const [messageEn, setMessageEn] = useState('Get 15% off with code CALI15 this Friday across all branches in Saudi Arabia.');
  const [messageAr, setMessageAr] = useState('احصل على خصم ١٥٪ بكود CALI15 يوم الجمعة في جميع فروعنا بالمملكة.');
  const [sent, setSent] = useState(false);

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3000);
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Push Notifications Broadcast</h2>
        <p className="text-xs text-gray-400">Send instant Firebase Cloud Messaging (FCM) & Socket alerts to customer devices in Saudi Arabia</p>
      </div>

      <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-6 max-w-2xl shadow-lg">
        <form onSubmit={handleSend} className="space-y-4 text-xs">
          <div>
            <label className="text-gray-300 block mb-1">Notification Title (English)</label>
            <input
              type="text"
              value={titleEn}
              onChange={e => setTitleEn(e.target.value)}
              className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="text-gray-300 block mb-1">Notification Title (Arabic)</label>
            <input
              type="text"
              value={titleAr}
              onChange={e => setTitleAr(e.target.value)}
              className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="text-gray-300 block mb-1">Message Body (English)</label>
            <textarea
              rows={2}
              value={messageEn}
              onChange={e => setMessageEn(e.target.value)}
              className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
            />
          </div>
          <div>
            <label className="text-gray-300 block mb-1">Message Body (Arabic)</label>
            <textarea
              rows={2}
              value={messageAr}
              onChange={e => setMessageAr(e.target.value)}
              className="w-full bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-white focus:outline-none focus:border-brand-red"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-brand-red text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow hover:bg-brand-darkRed transition text-sm"
          >
            <Send size={16} /> Broadcast to All Active Users
          </button>

          {sent && (
            <p className="text-emerald-400 text-center font-bold">
              ✓ Push notification successfully broadcasted to all customer devices!
            </p>
          )}
        </form>
      </div>
    </div>
  );
}
