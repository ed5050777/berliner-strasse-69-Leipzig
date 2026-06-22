import { useState } from 'react';
import { DEMAND_DRIVERS } from '../../data';
import { LocationDemandDriver } from '../../types';
import { MapPin, Navigation, Compass, Building, Landmark, Route } from 'lucide-react';

export default function LocationAnalysisSlide() {
  const [selectedDriver, setSelectedDriver] = useState<LocationDemandDriver>(DEMAND_DRIVERS[0]);

  // Positions on the SVG radar map coordinates relative to center (200, 200)
  // Let's place locations at varied concentric angles
  const radarPositions: Record<string, { x: number; y: number; angle: number; r: number }> = {
    'Neue Messe / Congress Center Leipzig': { x: 175, y: 130, angle: 300, r: 60 },
    'Logistics Clusters (Amazon, Momox, Aramark, DP World)': { x: 235, y: 170, angle: 30, r: 50 },
    'Sachsenpark': { x: 200, y: 270, angle: 90, r: 70 },
    'A14 Autobahn (Leipzig-Mitte)': { x: 120, y: 220, angle: 190, r: 90 },
    'BMW manufacturing Leipzig': { x: 290, y: 110, angle: 30, r: 140 },
    'Leipzig city centre (Hauptbahnhof)': { x: 100, y: 110, angle: 220, r: 150 },
    'Porsche Leipzig Assembly': { x: 280, y: 285, angle: 130, r: 160 },
    'Leipzig/Halle Airport (LEJ)': { x: 75, y: 260, angle: 245, r: 175 },
  };

  return (
    <div className="w-full text-slate-950 space-y-6">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
            <span className="text-blue-800 font-mono">04.</span>
            <span>Micro & Macro Location Analysis</span>
          </h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Strategically centered within Leipzig's northern commercial, trade fair, and logistics demand gateway.
          </p>
        </div>
        <div className="flex items-center space-x-1.5 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-none text-blue-800 text-[11px] font-mono font-bold">
          <Navigation className="h-3.5 w-3.5 text-blue-800" />
          <span>Reducing leisure volatility</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Radar Map Sandbox (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between min-h-[460px]">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center space-x-2 font-display">
              <Compass className="h-4 w-4 text-slate-900" />
              <span>Concentric Demand Radar (Asset Centered)</span>
            </h3>
            <span className="text-[10px] font-mono text-slate-500">Scale: Distance Rings (km)</span>
          </div>

          {/* SVG Map Container */}
          <div className="flex-1 flex items-center justify-center relative bg-slate-50 rounded-none border-2 border-slate-900 p-4 overflow-hidden shadow-sm">
            <svg
              viewBox="0 0 400 400"
              className="w-full max-w-[340px] aspect-square text-slate-500 select-none"
            >
              <defs>
                <radialGradient id="ringGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="#1e3a8a" stopOpacity={0.05} />
                  <stop offset="70%" stopColor="#cbd5e1" stopOpacity={0.1} />
                  <stop offset="100%" stopColor="#e2e8f0" stopOpacity={0.4} />
                </radialGradient>
              </defs>

              {/* Concentric Base Grids */}
              <circle cx="200" cy="200" r="180" fill="url(#ringGrad)" stroke="#64748b" strokeWidth="1" strokeDasharray="3 3" />
              <circle cx="200" cy="200" r="120" stroke="#94a3b8" strokeWidth="1" />
              <circle cx="200" cy="200" r="60" stroke="#cbd5e1" strokeWidth="1.5" />

              {/* Radius Labels */}
              <text x="205" y="135" className="fill-slate-500 text-[9px] font-mono leading-none">Walkability (&lt;1km)</text>
              <text x="205" y="75" className="fill-slate-500 text-[9px] font-mono leading-none">Commute (&lt;5km)</text>
              <text x="205" y="15" className="fill-slate-500 text-[9px] font-mono leading-none">Wider catchment (&lt;15km)</text>

              {/* Spider Grid Axes */}
              <line x1="200" y1="20" x2="200" y2="380" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="20" y1="200" x2="380" y2="200" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="72" y1="72" x2="328" y2="328" stroke="#cbd5e1" strokeWidth="1" />
              <line x1="72" y1="328" x2="328" y2="72" stroke="#cbd5e1" strokeWidth="1" />

              {/* Central Hub - Berliner Straße 69 */}
              <g className="cursor-default">
                <circle cx="200" cy="200" r="14" fill="#1e3a8a" className="opacity-10" />
                <circle cx="200" cy="200" r="8" fill="#1e3a8a" stroke="#ffffff" strokeWidth="2" />
                <text x="200" y="222" textAnchor="middle" className="fill-slate-900 text-[9px] font-bold uppercase tracking-wider font-sans">Berliner Str. 69</text>
              </g>

              {/* Interactive Nodes */}
              {DEMAND_DRIVERS.map((driver, index) => {
                const pos = radarPositions[driver.name] || { x: 200, y: 100 };
                const isSelected = selectedDriver.name === driver.name;

                return (
                  <g
                    key={index}
                    onClick={() => setSelectedDriver(driver)}
                    className="cursor-pointer group"
                  >
                    {/* Hover connector line */}
                    {isSelected && (
                      <line
                        x1="200"
                        y1="200"
                        x2={pos.x}
                        y2={pos.y}
                        stroke="#1e3a8a"
                        strokeWidth="1.5"
                        strokeDasharray="2 2"
                      />
                    )}
                    
                    {/* Interactive dot */}
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={isSelected ? 6 : 4}
                      fill={isSelected ? '#1e3a8a' : '#475569'}
                      stroke={isSelected ? '#ffffff' : 'transparent'}
                      strokeWidth={1}
                      className="transition-all duration-75 group-hover:r-7"
                    />

                    {/* Numeric Index Label helper */}
                    <text
                      x={pos.x}
                      y={pos.y - 8}
                      textAnchor="middle"
                      className={`text-[8px] font-mono select-none ${
                        isSelected ? 'fill-blue-800 font-bold' : 'fill-slate-600'
                      }`}
                    >
                      {index + 1}
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Quick Map Guide */}
            <div className="absolute bottom-3 left-3 flex flex-wrap gap-2 text-[8px] bg-white border border-slate-300 rounded-none p-2 max-w-xs leading-normal font-mono font-bold">
              <span className="flex items-center text-slate-700">
                <span className="h-1.5 w-1.5 rounded-full bg-slate-750 mr-1"></span> Corporate Driver
              </span>
              <span className="flex items-center text-blue-800">
                <span className="h-1.5 w-1.5 rounded-full bg-blue-800 mr-1"></span> Asset Hub
              </span>
            </div>
          </div>
        </div>

        {/* Selected Hub Details Panel (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          {/* Detailed Info for Selected Driver */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex-1 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-4">
                <span className="px-2.5 py-0.5 rounded-none bg-blue-50 border border-blue-200 text-[9px] text-blue-800 font-mono uppercase font-bold">
                  Demand Node details
                </span>
                <span className="text-[10px] text-slate-500 font-mono font-bold">
                  Class: {selectedDriver.type.toUpperCase()}
                </span>
              </div>

              <div className="flex items-start space-x-3 mb-3">
                <div className="p-2.5 rounded-none bg-blue-50 border border-blue-200 text-blue-800 shrink-0">
                  <Building className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-950 tracking-tight font-serif">
                    {selectedDriver.name}
                  </h4>
                  <p className="text-[11px] text-slate-500 font-mono mt-0.5">
                    Proximity to Berliner Str. 69: <span className="text-blue-805 font-bold">{selectedDriver.distance}</span>
                  </p>
                </div>
              </div>

              <p className="text-xs text-slate-700 font-normal leading-relaxed mb-4">
                {selectedDriver.description}
              </p>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-slate-200">
                <div className="bg-slate-50 p-2.5 rounded-none border border-slate-200">
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold">Travel Mode</p>
                  <p className="text-xs font-bold text-slate-900 mt-0.5">
                    {parseFloat(selectedDriver.distance) < 1 ? '🚶 walk-access' : '🚗 car-access'}
                  </p>
                </div>
                <div className="bg-slate-50 p-2.5 rounded-none border border-slate-200">
                  <p className="text-[9px] text-slate-500 uppercase tracking-widest font-mono font-bold">Primary Driver</p>
                  <p className="text-xs font-bold text-blue-850 mt-0.5">
                    {selectedDriver.category}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick List triggers */}
            <div className="mt-6">
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-mono font-bold block mb-2">
                Click a corporate location below:
              </span>
              <div className="grid grid-cols-2 gap-1.5 max-h-[140px] overflow-y-auto pr-1">
                {DEMAND_DRIVERS.map((drv, i) => (
                  <button
                    key={i}
                    onClick={() => setSelectedDriver(drv)}
                    className={`text-[9.5px] text-left px-2 py-1.5 rounded-none border truncate transition-all cursor-pointer font-bold ${
                      selectedDriver.name === drv.name
                        ? 'bg-slate-900 border-slate-950 text-white shadow-sm'
                        : 'bg-white border-slate-300 text-slate-705 hover:bg-slate-100'
                    }`}
                  >
                    {i + 1}. {drv.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Location Macro summary panel */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-4 flex items-start space-x-3 text-xs leading-normal text-slate-700 shadow-sm">
            <div className="p-2 bg-blue-50 border border-blue-200 text-blue-800 shrink-0 mt-0.5">
              <Route className="h-4 w-4" />
            </div>
            <div>
              <h5 className="font-bold text-slate-950 uppercase tracking-wider text-[10px] font-display">Strategic Macro Narrative</h5>
              <p className="text-[10px] text-slate-600 font-light mt-0.5 leading-relaxed">
                Leipzig is Germany's 8th largest city, projecting a major <strong>13.9% population expansion by 2030</strong>. Located near Leipzig/Halle Airport (Europe's 5th busiest cargo hub), the asset taps robust corporate demand rather than volatile weekend leisure lines.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
