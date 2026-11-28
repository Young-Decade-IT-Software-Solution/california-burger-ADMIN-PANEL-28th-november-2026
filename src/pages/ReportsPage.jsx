import React from 'react';
import { FileSpreadsheet, ShieldCheck, Download } from 'lucide-react';

export default function ReportsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-heading font-bold text-white">Financial Reports & ZATCA Tax Compliance</h2>
          <p className="text-xs text-gray-400">Simplified tax invoice audit summaries, 15% VAT breakdown in SAR and branch sales</p>
        </div>
        <button className="bg-brand-red text-white text-xs font-semibold px-4 py-2 rounded-xl flex items-center gap-1.5 shadow hover:bg-brand-darkRed transition">
          <Download size={14} /> Export ZATCA Ledger
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <div className="bg-[#18181c] border border-[#2a2a32] p-5 rounded-2xl">
          <p className="text-xs text-gray-400">Gross Sales (YTD)</p>
          <h3 className="text-2xl font-bold font-heading text-white mt-1">124,580.00 SAR</h3>
          <p className="text-[11px] text-emerald-400 mt-1">All branches across KSA</p>
        </div>
        <div className="bg-[#18181c] border border-[#2a2a32] p-5 rounded-2xl">
          <p className="text-xs text-gray-400">15% Standard VAT Collected</p>
          <h3 className="text-2xl font-bold font-heading text-brand-gold mt-1">18,687.00 SAR</h3>
          <p className="text-[11px] text-gray-400 mt-1">ZATCA VAT ID: 300000000000003</p>
        </div>
        <div className="bg-[#18181c] border border-[#2a2a32] p-5 rounded-2xl">
          <p className="text-xs text-gray-400">Total Tax Invoices Generated</p>
          <h3 className="text-2xl font-bold font-heading text-emerald-400 mt-1">1,420 Invoices</h3>
          <p className="text-[11px] text-gray-400 mt-1">100% compliant QR TLVs</p>
        </div>
      </div>
    </div>
  );
}
