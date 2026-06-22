import { useState } from 'react';
import { DD_PARTNERS } from '../../data';
import { DDPartner } from '../../types';
import { ShieldCheck, UserCheck, HelpCircle, Network, ArrowRight, ExternalLink } from 'lucide-react';

export default function DueDiligenceSlide() {
  const [selectedPartner, setSelectedPartner] = useState<DDPartner>(DD_PARTNERS[0]);

  // SVG coordinates for a clean hub-and-spoke diagram
  // Central Credit Committee Hub: (200, 200)
  const nodePositions: Record<string, { x: number; y: number; textAnchor: string }> = {
    'Willkie Farr & Gallagher LLP': { x: 80, y: 100, textAnchor: 'end' },
    'BNP Paribas Real Estate': { x: 80, y: 300, textAnchor: 'end' },
    "Lender's Technical DD & Project Monitor": { x: 320, y: 100, textAnchor: 'start' },
    "Seller's Legal & Title Notary": { x: 320, y: 300, textAnchor: 'start' },
  };

  return (
    <div className="w-full text-slate-950 space-y-6">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
            <span className="text-blue-800 font-mono">05.</span>
            <span>Professional Due Diligence Network</span>
          </h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Sovereign risk underwriting backed by tier-1 global legal advisers and independent technical monitors.
          </p>
        </div>
        <div className="flex items-center space-x-1.5 bg-emerald-50 border border-emerald-200 px-3.5 py-1.5 rounded-none text-emerald-800 text-[11px] font-mono font-bold">
          <ShieldCheck className="h-4 w-4 text-emerald-700" />
          <span>Professional Reliance Secured</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* SVG Interactive Spoke Diagram (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between min-h-[440px]">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center space-x-2 font-display">
                <Network className="h-4 w-4 text-slate-900" />
                <span>Interactive Reliance Alignment Graph</span>
              </h3>
              <span className="text-[10px] text-slate-500 font-mono font-bold">Adviser Node Links</span>
            </div>

            <p className="text-xs text-slate-650 font-normal leading-relaxed mb-4">
              Click individual advisor nodes inside the reliance flowchart below to view underlying scopes, legal warranty limits, and reliance status underwritten for the Lender syndicate.
            </p>
          </div>

          {/* SVG canvas */}
          <div className="flex-1 flex items-center justify-center relative bg-slate-50 rounded-none border-2 border-slate-900 p-4 shadow-sm">
            <svg
              viewBox="0 0 400 400"
              className="w-full max-w-[340px] aspect-square select-none"
            >
              {/* Connection Lines from Center Hub to spokes */}
              {DD_PARTNERS.map((partner, index) => {
                const pos = nodePositions[partner.name] || { x: 200, y: 200, textAnchor: 'start' };
                const isSelected = selectedPartner.name === partner.name;

                return (
                  <g key={index}>
                    {/* Glowing outer trace */}
                    {isSelected && (
                      <line
                        x1="200"
                        y1="200"
                        x2={pos.x}
                        y2={pos.y}
                        stroke="#1e3a8a"
                        strokeWidth="3"
                        className="opacity-15"
                      />
                    )}
                    {/* Solid connector */}
                    <line
                      x1="200"
                      y1="200"
                      x2={pos.x}
                      y2={pos.y}
                      stroke={isSelected ? '#1e3a8a' : '#cbd5e1'}
                      strokeWidth={isSelected ? '2' : '1'}
                      strokeDasharray={partner.relianceGranted ? '0' : '4 4'}
                    />
                  </g>
                );
              })}

              {/* Central Hub: Credit Committee */}
              <g className="cursor-default">
                <rect
                  x="130"
                  y="160"
                  width="140"
                  height="80"
                  rx="0"
                  fill="#ffffff"
                  stroke="#0f172a"
                  strokeWidth="2"
                />
                <text
                  x="200"
                  y="195"
                  textAnchor="middle"
                  className="fill-blue-800 text-[10px] font-bold font-mono uppercase tracking-wider"
                >
                  Lender Syndicate
                </text>
                <text
                  x="200"
                  y="215"
                  textAnchor="middle"
                  className="fill-slate-900 text-[10px] font-extrabold uppercase font-sans tracking-tight"
                >
                  Credit Committee
                </text>
              </g>

              {/* Interactive Spokes */}
              {DD_PARTNERS.map((partner, index) => {
                const pos = nodePositions[partner.name] || { x: 200, y: 200, textAnchor: 'start' };
                const isSelected = selectedPartner.name === partner.name;

                return (
                  <g
                    key={index}
                    onClick={() => setSelectedPartner(partner)}
                    className="cursor-pointer group"
                  >
                    {/* Glowing outer node circle on hover */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r="20"
                      fill="#ffffff"
                      stroke={isSelected ? '#1e3a8a' : '#475569'}
                      strokeWidth="2"
                      className="transition-all duration-75"
                    />

                    {/* Mini firm designation text badge inside circle */}
                    <text
                      x={pos.x}
                      y={pos.y + 3}
                      textAnchor="middle"
                      className={`text-[8px] font-mono font-bold select-none ${
                        isSelected ? 'fill-blue-800' : 'fill-slate-500'
                      }`}
                    >
                      {partner.logoText.split(' ')[0]}
                    </text>

                    {/* Outward Firm Names on left & right sides of node */}
                    <text
                      x={pos.x + (pos.textAnchor === 'end' ? -26 : 26)}
                      y={pos.y + 4}
                      textAnchor={pos.textAnchor}
                      className={`text-[9.5px] font-bold uppercase whitespace-nowrap select-none group-hover:fill-blue-800 ${
                        isSelected ? 'fill-slate-950 font-black' : 'fill-slate-600'
                      }`}
                    >
                      {partner.name.split(' ')[0]} {partner.name.split(' ')[1] || ''}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Quick Reliance Legend info */}
            <div className="absolute bottom-3 left-3 bg-white border border-slate-300 rounded-none p-2.5 max-w-xs text-[9px] leading-normal flex flex-col space-y-1 font-mono font-bold">
              <span className="flex items-center text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-600 mr-1.5"></span> Solid Line: Reliance Granted to Underwriter
              </span>
              <span className="flex items-center text-slate-700">
                <span className="h-1.5 w-1.5 rounded-dashed rounded bg-slate-400 border border-slate-400 mr-1.5"></span> Dashed Line: In-Progress Reliance
              </span>
            </div>
          </div>
        </div>

        {/* Selected Spoke Partner Details Panel (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          {/* Detailed Advisor Card info */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                <span className="px-2.5 py-0.5 rounded-none bg-blue-50 border border-blue-200 text-[9px] text-blue-800 font-mono uppercase font-bold">
                  Adviser Profile
                </span>
                <span className={`text-[9.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-none border ${
                  selectedPartner.relianceGranted ? 'bg-emerald-50 text-emerald-800 border-emerald-200' : 'bg-blue-50 text-blue-800 border-blue-200'
                }`}>
                  {selectedPartner.relianceGranted ? 'Reliance complete' : 'Verification pending'}
                </span>
              </div>

              <div className="flex items-start space-x-3 mb-3">
                <div className="p-2.5 bg-blue-50 border border-blue-200 text-blue-800 rounded-none shrink-0">
                  <UserCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950 tracking-tight font-serif">
                    {selectedPartner.name}
                  </h4>
                  <p className="text-[10px] text-slate-500 font-mono mt-0.5">
                    Role: {selectedPartner.role}
                  </p>
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div className="text-xs">
                  <span className="text-slate-500 block font-mono text-[9px] uppercase font-bold">Diligence Scope Underwritten:</span>
                  <p className="text-slate-800 font-normal mt-1 leading-relaxed font-serif">
                    {selectedPartner.scope}
                  </p>
                </div>

                <div className="p-3 bg-slate-50 rounded-none border border-slate-200 text-xs">
                  <span className="text-blue-850 font-bold font-mono text-[9px] uppercase block">Legal Reliance Parameters:</span>
                  <p className="text-slate-700 font-normal mt-1 leading-relaxed">
                    {selectedPartner.relianceDetails}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Selection Buttons list */}
            <div className="mt-6 pt-4 border-t border-slate-200">
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono block mb-2 font-bold">
                Switch advisor profile:
              </span>
              <div className="flex flex-wrap gap-1.5">
                {DD_PARTNERS.map((pt, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedPartner(pt)}
                    className={`text-[9.5px] px-2.5 py-1.5 rounded-none border truncate transition-all cursor-pointer font-bold ${
                      selectedPartner.name === pt.name
                        ? 'bg-slate-900 border-slate-950 text-white shadow-sm'
                        : 'bg-white border-slate-300 text-slate-650 hover:bg-slate-100'
                    }`}
                  >
                    {pt.logoText.split(' ')[0]}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Underwriter Note */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-4 text-[10.5px] text-slate-700 leading-relaxed shadow-sm font-medium">
            📌 <strong>Institutional standard:</strong> Red-flag, structural, and valuation reliance binds these tier-1 advisers directly to our lending vehicle (Spv), keeping underwriting risk fully secured.
          </div>
        </div>
      </div>
    </div>
  );
}
