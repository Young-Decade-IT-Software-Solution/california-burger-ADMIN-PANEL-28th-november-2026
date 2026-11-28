import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { MessageSquareWarning, Send, CheckCircle2 } from 'lucide-react';

export default function ComplaintsPage() {
  const [complaints, setComplaints] = useState([]);
  const [loading, setLoading] = useState(true);
  const [replyText, setReplyText] = useState({});

  useEffect(() => {
    api.getComplaints().then(res => {
      setComplaints(res.data?.complaints || []);
      setLoading(false);
    });
  }, []);

  const handleRespond = (id) => {
    const text = replyText[id];
    if (!text) return;
    api.respondComplaint(id, text);
    setComplaints(complaints.map(c => c._id === id ? { ...c, status: 'resolved', adminResponse: text } : c));
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h2 className="text-xl font-heading font-bold text-white">Customer Complaints & Inquiries</h2>
        <p className="text-xs text-gray-400">Direct feedback submissions from app customers, sorted by branch and priority</p>
      </div>

      <div className="space-y-4">
        {complaints.map((c) => (
          <div key={c._id} className="bg-[#18181c] border border-[#2a2a32] rounded-2xl p-5 shadow-lg space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono font-bold text-xs text-brand-red">{c.complaintNumber}</span>
                <h3 className="font-heading font-bold text-base text-white mt-0.5">{c.subject}</h3>
                <p className="text-xs text-gray-400">
                  From: <strong className="text-white">{c.user?.name}</strong> ({c.user?.phone}) • Branch: <strong className="text-white">{c.branch?.nameEn}</strong>
                </p>
              </div>
              <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                c.status === 'resolved'
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-red-500/20 text-red-400 border border-red-500/30'
              }`}>
                {c.status}
              </span>
            </div>

            <div className="bg-[#121215] border border-[#24242c] p-3.5 rounded-xl text-xs text-gray-300 leading-relaxed">
              "{c.description}"
            </div>

            {c.adminResponse ? (
              <div className="bg-emerald-950/20 border border-emerald-500/30 p-3.5 rounded-xl text-xs text-emerald-300 flex items-start gap-2">
                <CheckCircle2 size={16} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="font-bold text-emerald-400">Official Care Team Response:</p>
                  <p className="mt-0.5 text-gray-200">{c.adminResponse}</p>
                </div>
              </div>
            ) : (
              <div className="pt-2 flex gap-3">
                <input
                  type="text"
                  placeholder="Type official response to customer (dispatched via in-app push)..."
                  value={replyText[c._id] || ''}
                  onChange={(e) => setReplyText({ ...replyText, [c._id]: e.target.value })}
                  className="flex-1 bg-[#121215] border border-[#2a2a32] px-4 py-2 rounded-xl text-xs text-white focus:outline-none focus:border-brand-red"
                />
                <button
                  onClick={() => handleRespond(c._id)}
                  className="bg-brand-red text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow hover:bg-brand-darkRed transition"
                >
                  <Send size={13} /> Send Resolution
                </button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
