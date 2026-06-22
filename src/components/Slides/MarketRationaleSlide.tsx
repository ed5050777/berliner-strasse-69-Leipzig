import { useState } from 'react';
import { BarChart3, TrendingUp, Users, DollarSign, ArrowUpRight, Percent } from 'lucide-react';

export default function MarketRationaleSlide() {
  const [hoveredYear, setHoveredYear] = useState<string | null>(null);

  // Historical data for overnight stays in Leipzig (in millions)
  const staysHistory = [
    { year: '2019', stays: 3.58, label: 'Pre-pandemic Peak' },
    { year: '2020', stays: 1.82, label: 'Global Restraints' },
    { year: '2021', stays: 2.15, label: 'Partial Rebound' },
    { year: '2022', stays: 3.12, label: 'Strong Recovery' },
    { year: '2023', stays: 3.55, label: 'Close to Parity' },
    { year: '2024', stays: 3.80, label: 'Historical High (+6.2% over 2019)' },
  ];

  // SVG chart parameters
  const chartHeight = 160;
  const chartWidth = 360;
  const maxStays = 4.0;

  return (
    <div className="w-full text-slate-950 space-y-6">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
            <span className="text-blue-800 font-mono">06.</span>
            <span>Leipzig Hospitality Market Underwriting</span>
          </h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Underwriting macro benchmarks: High liquidity, robust demand recovery, and compelling price advantages.
          </p>
        </div>
        <div className="flex items-center space-x-1.5 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-none text-blue-800 text-[11px] font-mono font-bold">
          <TrendingUp className="h-4 w-4 text-blue-800" />
          <span>Market Stays: +6.2% vs. 2019 levels</span>
        </div>
      </div>

      {/* Grid of Main Data Cards & Interactive Graphs */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* SVG Stays History Chart (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
              <h3 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center space-x-2 font-display">
                <BarChart3 className="h-4 w-4 text-slate-900" />
                <span>Overnight Stays Progression (Leipzig / Millions)</span>
              </h3>
              <span className="text-[10px] text-slate-500 font-mono font-bold">Annual Volume (M p.a.)</span>
            </div>
            
            <p className="text-xs text-slate-750 font-normal leading-relaxed mb-6 font-serif">
              Leipzig’s hotel market recorded a record-breaking <strong>3.8 million overnight stays</strong> alongside <strong>2.0 million independent guest arrivals in 2024</strong>—a full 6.2% expansion above high baseline 2019 pre-pandemic totals.
            </p>
          </div>

          {/* Interactive Custom SVG Chart */}
          <div className="flex flex-col items-center">
            <div className="relative w-full max-w-lg bg-slate-50 p-4 rounded-none border border-slate-300">
              <svg viewBox={`0 0 ${chartWidth} ${chartHeight}`} className="w-full">
                {/* Horizontal grid lines */}
                {[0, 1, 2, 3, 4].map((gridLine) => {
                  const yPos = chartHeight - (gridLine / maxStays) * chartHeight * 0.85 - 20;
                  return (
                    <g key={gridLine} className="opacity-40">
                      <line x1="30" y1={yPos} x2={chartWidth - 10} y2={yPos} stroke="#cbd5e1" strokeWidth="1" />
                      <text x="5" y={yPos + 3} className="fill-slate-605 text-[8.5px] font-mono font-bold">{gridLine}M</text>
                    </g>
                  );
                })}

                {/* Bars */}
                {staysHistory.map((item, idx) => {
                  const barWidth = 36;
                  const spacing = (chartWidth - 50) / staysHistory.length;
                  const xPos = 40 + idx * spacing;
                  const barHeight = (item.stays / maxStays) * chartHeight * 0.85;
                  const yPos = chartHeight - barHeight - 20;
                  const isHovered = hoveredYear === item.year;

                  return (
                    <g
                      key={item.year}
                      onMouseEnter={() => setHoveredYear(item.year)}
                      onMouseLeave={() => setHoveredYear(null)}
                      className="cursor-pointer"
                    >
                      {/* Active Year Glow Overlay */}
                      {isHovered && (
                        <rect
                          x={xPos - 5}
                          y="10"
                          width={barWidth + 10}
                          height={chartHeight - 30}
                          fill="rgba(30,58,138,0.05)"
                          rx="0"
                        />
                      )}

                      {/* Main Bar */}
                      <rect
                        x={xPos}
                        y={yPos}
                        width={barWidth}
                        height={barHeight}
                        fill={isHovered ? '#1e3a8a' : '#475569'}
                        stroke="#0f172a"
                        strokeWidth="1.5"
                        rx="0"
                        className="transition-colors duration-75"
                      />

                      {/* Numeric Value Label */}
                      <text
                        x={xPos + barWidth / 2}
                        y={yPos - 6}
                        textAnchor="middle"
                        className={`text-[9.5px] font-mono font-bold italic ${
                          isHovered ? 'fill-blue-800' : 'fill-slate-700'
                        }`}
                      >
                        {item.stays.toFixed(2)}M
                      </text>

                      {/* Year Axis Label */}
                      <text
                        x={xPos + barWidth / 2}
                        y={chartHeight - 4}
                        textAnchor="middle"
                        className={`text-[9.5px] font-mono font-bold ${
                          isHovered ? 'fill-slate-950' : 'fill-slate-500'
                        }`}
                      >
                        {item.year}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Year Tooltip Overlay Box */}
              <div className="h-6 mt-2 flex items-center justify-center text-[10px] font-mono text-slate-500 font-bold">
                {hoveredYear ? (
                  <span className="text-blue-850">
                    {hoveredYear} Metrics: {staysHistory.find((y) => y.year === hoveredYear)?.label}
                  </span>
                ) : (
                  <span>Hover bars to view specific growth indicators</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Competitive Pricing & International segment ratios (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {/* Competitive Advantage card */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
            <h3 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center space-x-2 border-b border-slate-200 pb-3 mb-4 font-display">
              <DollarSign className="h-4 w-4 text-emerald-800" />
              <span>Competitive Price Advantage</span>
            </h3>

            <p className="text-xs text-slate-700 font-normal leading-relaxed mb-4">
              Leipzig offers an exceptionally high luxury/mid-market price delta. Its lower pricing stimulates steady B2B volume-contracting:
            </p>

            {/* Side-by-side indicator bar */}
            <div className="space-y-4 pt-2">
              <div>
                <div className="flex justify-between text-xs font-mono mb-1 font-bold">
                  <span className="text-slate-500">Leipzig Average Overnight ADR</span>
                  <span className="text-blue-800 font-black">€90.42</span>
                </div>
                <div className="w-full bg-slate-100 h-4 border-2 border-slate-900 rounded-none overflow-hidden">
                  <div className="bg-blue-800 h-full border-r-2 border-slate-950" style={{ width: `${(90.42 / 113.73) * 100}%` }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono mb-1 font-bold">
                  <span className="text-slate-500">German National Average ADR</span>
                  <span className="text-slate-700 font-black">€113.73</span>
                </div>
                <div className="w-full bg-slate-100 h-4 border-2 border-slate-900 rounded-none overflow-hidden">
                  <div className="bg-slate-400 h-full border-r-2 border-slate-950" style={{ width: '100%' }}></div>
                </div>
              </div>
            </div>

            {/* Bullet note */}
            <div className="mt-5 p-3 rounded-none bg-slate-50 border border-slate-300 text-[11px] text-slate-700 leading-normal font-medium">
              💡 <strong>Underwriters Insight:</strong> The 3-star plus brand positioning is primed to capture corporate volume travel seeking efficiency within a sub-100 euro budget ceiling.
            </div>
          </div>

          {/* International Guest Arrivals expansion */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
            <h3 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center space-x-2 border-b border-slate-200 pb-3 mb-4 font-display">
              <Users className="h-4 w-4 text-blue-800" />
              <span>International Demographics</span>
            </h3>

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 p-3 rounded-none border border-slate-300 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold flex items-center">
                    <ArrowUpRight className="h-3.5 w-3.5 text-blue-800 mr-1" /> Stays Growth
                  </span>
                  <p className="text-xl font-black font-mono text-slate-950 mt-2">+10.0% / yr</p>
                </div>
                <p className="text-[10px] text-slate-600 font-light mt-1.5 leading-normal">
                  Sustained foreign guest overnight stays rise recorded.
                </p>
              </div>

              <div className="bg-slate-50 p-3 rounded-none border border-slate-300 flex flex-col justify-between">
                <div>
                  <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold flex items-center">
                    <Percent className="h-3.5 w-3.5 text-emerald-750 mr-1" /> Volume Ratio
                  </span>
                  <p className="text-xl font-black font-mono text-slate-950 mt-2">15.5% share</p>
                </div>
                <p className="text-[10px] text-slate-600 font-light mt-1.5 leading-normal">
                  Representing 590,455 rooms, stabilizing against seasonal drops.
                </p>
              </div>
            </div>

            <p className="text-[10.5px] text-slate-500 font-mono text-center mt-3.5 italic font-bold">
              Core Source Markets: Netherlands, United States, Poland, Austria, United Kingdom.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
