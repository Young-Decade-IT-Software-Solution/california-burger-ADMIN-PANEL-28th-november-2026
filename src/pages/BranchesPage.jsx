import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { MapPin, Phone, Star, Navigation, ExternalLink } from 'lucide-react';

export default function BranchesPage() {
  const [branches, setBranches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api.getBranches().then(res => {
      setBranches(res.data?.branches || []);
      setLoading(false);
    });
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Branch Locations (Kingdom of Saudi Arabia)</h2>
        <p className="text-xs text-gray-400">Addresses, Google Maps coordinates, operating hours and Google Reviews</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {branches.map((b) => (
          <div key={b._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-6 shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] bg-brand-red/10 text-brand-red font-bold px-2.5 py-0.5 rounded-md border border-brand-red/20 uppercase tracking-wider">
                  {b.city}
                </span>
                <h3 className="font-heading font-bold text-lg text-white mt-1.5">{b.nameEn}</h3>
                <p className="text-xs text-brand-gold">{b.nameAr}</p>
              </div>
              <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-lg border border-amber-500/20 text-xs font-bold">
                <Star size={14} className="fill-amber-400" />
                <span>{b.averageRating} ({b.reviewCount})</span>
              </div>
            </div>

            <div className="mt-4 space-y-2 text-xs text-gray-300">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-gray-500" />
                <span>{b.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-gray-500" />
                <span>12:00 PM - 02:00 AM Daily</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-[#25252e] flex items-center justify-between">
              <a
                href={b.googleReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="text-xs text-brand-gold hover:underline flex items-center gap-1 font-medium"
              >
                <span>Google Review Destination</span>
                <ExternalLink size={12} />
              </a>

              <span className="text-[11px] bg-emerald-500/10 text-emerald-400 font-semibold px-2 py-0.5 rounded-md">
                Waitlist Active
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
