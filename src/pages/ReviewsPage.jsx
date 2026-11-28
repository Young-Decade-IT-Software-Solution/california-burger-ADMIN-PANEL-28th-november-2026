import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { Star, ExternalLink, ThumbsUp } from 'lucide-react';

export default function ReviewsPage() {
  const [branches, setBranches] = useState([]);

  useEffect(() => {
    api.getBranches().then(res => setBranches(res.data?.branches || []));
  }, []);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Google Reviews Configuration</h2>
        <p className="text-xs text-gray-400">Branch-specific Google Review destination links allowing customers to submit reviews effortlessly</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {branches.map(b => (
          <div key={b._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg">
            <div className="flex items-start justify-between">
              <div>
                <h3 className="font-heading font-bold text-base text-white">{b.nameEn}</h3>
                <p className="text-xs text-gray-400">{b.city}, Saudi Arabia</p>
              </div>
              <div className="flex items-center gap-1 bg-amber-500/10 text-amber-400 px-2.5 py-1 rounded-lg text-xs font-bold border border-amber-500/20">
                <Star size={14} className="fill-amber-400" />
                <span>{b.averageRating} ({b.reviewCount} Reviews)</span>
              </div>
            </div>

            <div className="mt-4">
              <label className="text-[11px] text-gray-400 block mb-1">Direct Google Review Destination URL:</label>
              <div className="bg-[#121215] border border-[#2a2a32] p-2.5 rounded-xl text-xs text-brand-gold font-mono truncate">
                {b.googleReviewUrl}
              </div>
            </div>

            <div className="mt-5 pt-3 border-t border-[#25252e] flex justify-end">
              <a
                href={b.googleReviewUrl}
                target="_blank"
                rel="noreferrer"
                className="bg-brand-red text-white text-xs font-semibold px-3 py-1.5 rounded-lg flex items-center gap-1.5 shadow hover:bg-brand-darkRed transition"
              >
                <span>Test Link</span>
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
