import React from 'react';
import { Globe } from 'lucide-react';

export default function ContentPage() {
  const strings = [
    { key: 'app_name', en: 'The California Burger', ar: 'ذا كاليفورنيا برجر' },
    { key: 'tagline', en: 'Authentic Smashed Burgers & Shakes', ar: 'أشهى سماش برجر وميلك شيك على أصولها' },
    { key: 'order_now', en: 'Order Delivery Now', ar: 'اطلب التوصيل الآن' },
    { key: 'join_waitlist', en: 'Join Digital Waitlist', ar: 'الانضمام لقائمة الانتظار' },
    { key: 'complaints', en: 'Customer Care & Complaints', ar: 'خدمة العملاء والشكاوى' },
    { key: 'rewards', en: 'Cali Club Loyalty Rewards', ar: 'مكافآت نادي ولاء كاليفورنيا' },
    { key: 'games', en: 'Interactive Games While Waiting', ar: 'ألعاب تفاعلية أثناء الانتظار' },
  ];

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Bilingual Language Support (English & Arabic)</h2>
        <p className="text-xs text-gray-400">Complete English and verified Arabic localization strings with RTL layout assurance</p>
      </div>

      <div className="bg-[#18181c] border border-[#2a2a32] rounded-2xl overflow-hidden shadow-lg">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-[#26262e] text-gray-400 text-xs uppercase tracking-wider bg-[#141417]">
              <th className="py-3 px-4">Key Identifier</th>
              <th className="py-3 px-4">English String (LTR)</th>
              <th className="py-3 px-4 text-right">Arabic Translation (RTL)</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#22222a]">
            {strings.map((s, idx) => (
              <tr key={idx} className="hover:bg-[#1f1f26] transition">
                <td className="py-3 px-4 font-mono text-xs text-brand-gold">{s.key}</td>
                <td className="py-3 px-4 text-white font-medium">{s.en}</td>
                <td className="py-3 px-4 text-brand-red font-medium text-right font-sans" dir="rtl">{s.ar}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
