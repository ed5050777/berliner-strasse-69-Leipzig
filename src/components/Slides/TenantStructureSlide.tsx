import { Building2, ShieldAlert, FileText, Landmark, RefreshCw, BarChart2, DollarSign } from 'lucide-react';

export default function TenantStructureSlide() {
  const brands = [
    { name: 'ProfilHotels', type: 'Premium Business' },
    { name: 'Collection by Ligula', type: 'Bespoke Luxury' },
    { name: 'Motel L', type: 'Design-led Budget' },
    { name: 'Good Morning Hotels', type: 'Standard Select' },
    { name: 'Apartments by Ligula', type: 'Long-stay/Corporate' },
    { name: 'Hosting by Ligula', type: 'Bespoke Operative' },
  ];

  return (
    <div className="w-full text-slate-950 space-y-6">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
            <span className="text-blue-800 font-mono">08.</span>
            <span>Tenant & Off-Taker Structure (Ligula)</span>
          </h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Credit underwriting of Sweden's mid-market hospitality operator backing the 20-year absolute lease.
          </p>
        </div>
        <div className="flex items-center space-x-1.5 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-none text-blue-800 text-[11px] font-mono font-bold">
          <Landmark className="h-4 w-4 text-blue-800" />
          <span>Tenant Covenant Secured</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Operator profile dossier (Left 5 Cols) */}
        <div className="lg:col-span-5 bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center space-x-3 pb-3 border-b border-slate-200">
              <div className="p-2.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-none shrink-0">
                <Building2 className="h-5.5 w-5.5" />
              </div>
              <div>
                <h3 className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Off-taker Operator</h3>
                <h4 className="text-sm font-bold text-slate-950 tracking-tight font-serif">Ligula Hospitality Group AB</h4>
                <p className="text-[10px] text-slate-500 font-mono font-bold mt-0.5">HQ: Gothenburg, Sweden</p>
              </div>
            </div>

            {/* Scale KPI items */}
            <div className="grid grid-cols-2 gap-4 py-1">
              <div className="bg-slate-50 p-3 rounded-none border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold">Turnover (SEK)</p>
                <p className="text-base font-black text-slate-950 mt-1 font-serif">SEK 1.5bn</p>
                <p className="text-[9px] text-slate-500 font-semibold mt-1">Sturdy recurring revenue</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-none border-2 border-slate-900 shadow-[2px_2px_0px_0px_rgba(15,23,42,1)]">
                <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold">Total Scale</p>
                <p className="text-base font-black text-slate-950 mt-1 font-serif">~45 Hotels</p>
                <p className="text-[9px] text-slate-500 font-semibold mt-1">Sweden, Denmark, Germany</p>
              </div>
            </div>

            {/* Operator Brands Segment Block */}
            <div className="pt-2">
              <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider block mb-2 font-bold">Multibrand Portfolio</span>
              <div className="grid grid-cols-3 gap-1.5">
                {brands.map((b, i) => (
                  <div key={i} className="bg-white p-2 border border-slate-300 text-center flex flex-col justify-between h-[52px] shadow-sm">
                    <span className="text-[9px] font-bold text-slate-950 truncate font-sans">{b.name}</span>
                    <span className="text-[8.5px] text-slate-500 leading-none mt-1 font-medium">{b.type}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="text-[10.5px] text-slate-500 font-normal font-serif leading-relaxed border-t border-slate-200 pt-3.5 mt-4">
            Founded 2011, Ligula Hospitality Group holds strong credit credentials, with dedicated pan-European management covering major regional B2B transit-hubs.
          </p>
        </div>

        {/* Triple Lease Lock Waterfall (Right 7 Cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center space-x-2 font-display">
                <FileText className="h-4 w-4 text-slate-900" />
                <span>Interlocking Underwriting Lease Covenants</span>
              </h3>
              <span className="text-[10px] font-mono text-emerald-800 font-extrabold uppercase">Active Signed Lease</span>
            </div>

            {/* Triple security blocks */}
            <div className="space-y-3 pt-2">
              {/* Block 1 */}
              <div className="p-3 bg-white border-2 border-slate-900 shadow-sm border-l-8 border-l-slate-800 flex items-start space-x-3.5">
                <div className="p-2.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-none shrink-0">
                  <BarChart2 className="h-4.5 w-4.5" />
                </div>
                <div className="text-xs">
                  <h4 className="text-slate-950 font-bold font-serif text-sm">20-Year Absolute Term + 2x5 Renewal Option</h4>
                  <p className="text-slate-655 font-normal mt-1 leading-relaxed font-serif">
                    A fixed absolute lease committing the tenant for 20 years from physical building handover, creating a long-term commercial annuity pool.
                  </p>
                </div>
              </div>

              {/* Block 2 */}
              <div className="p-3 bg-white border-2 border-slate-900 shadow-sm border-l-8 border-l-emerald-800 flex items-start space-x-3.5">
                <div className="p-2.5 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-none shrink-0">
                  <RefreshCw className="h-4.5 w-4.5 animate-spin-slow" />
                </div>
                <div className="text-xs">
                  <h4 className="text-slate-950 font-bold font-serif text-sm">100% Fully Index-Linked Inflation Protection</h4>
                  <p className="text-slate-655 font-normal mt-1 leading-relaxed font-serif">
                    Lease holds strict 100% inflation index-link indexing (linked to Euro-zone CPI). Mitigates currency depreciation risks over the 24-month dev phase.
                  </p>
                </div>
              </div>

              {/* Block 3 */}
              <div className="p-3 bg-white border-2 border-slate-900 shadow-sm border-l-8 border-l-blue-800 flex items-start space-x-3.5">
                <div className="p-2.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-none shrink-0">
                  <DollarSign className="h-4.5 w-4.5" />
                </div>
                <div className="text-xs">
                  <h4 className="text-slate-950 font-bold font-serif text-sm">€1.905m Net Rent p.a. with €2.3m Cash Escrow</h4>
                  <p className="text-slate-655 font-normal mt-1 leading-relaxed font-serif">
                    Secured rental income of €1.905m p.a. A 6-month rent-free start post-handover is fully neutralized by a <strong>€2.3m bank guarantee</strong> kept in security escrow immediately usable.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Underwriting security safeguard note */}
          <div className="mt-6 p-4 bg-blue-50 border-2 border-blue-200 rounded-none flex items-start space-x-3 text-xs text-blue-900 font-serif leading-relaxed">
            <ShieldAlert className="h-5 w-5 shrink-0 text-blue-800 mt-0.5" />
            <div>
              <p>
                <strong>Credit Committee Safeguard:</strong> The €2.3m bank guarantee covers approx. 14.5 months of total sovereign rent exposure, protecting the syndicate far beyond standard German industry benchmarks.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
