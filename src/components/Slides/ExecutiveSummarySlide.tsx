import { useState } from 'react';
import { FINANCIAL_TERMS } from '../../data';
import { Calculator, Shield, Percent, BarChart3, TrendingUp, Sparkles } from 'lucide-react';

interface ExecutiveSummarySlideProps {
  onNext: () => void;
}

export default function ExecutiveSummarySlide({ onNext }: ExecutiveSummarySlideProps) {
  // Simulator State
  const [euribor, setEuribor] = useState<number>(3.25); // Current standard Euribor
  const [simulatedFacility, setSimulatedFacility] = useState<number>(14.5); // €14.5m limit

  // Constants
  const MARGIN = 10.0;
  const EURIBOR_FLOOR = 2.25;
  const GDC = 20.5; // €20.5m Total Cost
  const GDV_POST = 26.5; // €26.5m Post-Incentive GDV
  const GDV_PRE = 28.0; // €28.0m Pre-Incentive GDV

  // Calculations
  const calculatedEuribor = Math.max(euribor, EURIBOR_FLOOR);
  const totalInterest = MARGIN + calculatedEuribor;
  const calculatedLTC = (simulatedFacility / GDC) * 100;
  const calculatedLTGDV = (simulatedFacility / GDV_POST) * 100;

  return (
    <div className="w-full text-slate-900 space-y-6">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
            <span className="text-blue-800 font-mono">01.</span>
            <span>Executive Summary & Underwriting Matrix</span>
          </h2>
          <p className="text-xs text-slate-500 font-light">
            Definitive transaction terms and capital structures underwritings.
          </p>
        </div>
        <div className="flex items-center space-x-2 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-none text-emerald-800 text-xs font-bold">
          <Shield className="h-4 w-4 text-emerald-700" />
          <span className="font-mono">Locked Covenant: First-Ranking land charge security</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Core Financial Matrix Table (Left 7 Cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none overflow-hidden shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col">
          <div className="bg-slate-900 px-6 py-4 border-b-2 border-slate-950 flex items-center justify-between">
            <h3 className="text-sm font-bold text-white tracking-widest uppercase">Exact Underwriting Parameters</h3>
            <span className="text-[10px] font-mono text-slate-300 uppercase tracking-widest">Leipzig Base</span>
          </div>

          <div className="flex-1 overflow-x-auto">
            <table className="w-full text-left quote-table">
              <thead>
                <tr className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 font-mono bg-slate-50">
                  <th className="py-3 px-6 h-10 align-middle">Funding Term</th>
                  <th className="py-3 px-4 h-10 align-middle">Declared Parameter</th>
                  <th className="py-3 px-4 h-10 align-middle text-right text-slate-950">Syndicate Limit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {FINANCIAL_TERMS.map((term, idx) => (
                  <tr
                    key={idx}
                    className="hover:bg-slate-50 transition-colors text-xs text-slate-700"
                  >
                    <td className="py-3.5 px-6 font-medium text-slate-950 flex flex-col">
                      <span className="font-bold">{term.label}</span>
                      <span className="text-[10px] text-slate-500 font-light mt-0.5">{term.note}</span>
                    </td>
                    <td className="py-3.5 px-4 font-mono text-blue-800 text-left font-bold">
                      {term.exactCode}
                    </td>
                    <td className="py-3.5 px-4 font-mono text-slate-900 text-right font-black font-serif italic text-sm">
                      {term.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Dynamic Underwriter Sandbox Simulator (Right 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          {/* Underwriter Simulation Console */}
          <div className="bg-slate-50 border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden">
            <div className="absolute top-0 right-0 h-5 bg-slate-900 w-24 flex items-center justify-center border-l-2 border-b-2 border-slate-950">
              <span className="text-[8px] uppercase tracking-widest text-white font-bold flex items-center space-x-1">
                <Sparkles className="h-2 w-2 mr-1" /> Ready
              </span>
            </div>

            <h3 className="text-sm font-bold text-slate-950 tracking-wide uppercase flex items-center space-x-2 mb-4 font-serif">
              <Calculator className="h-4 w-4 text-slate-900" />
              <span>Interactive Financial Sandbox</span>
            </h3>

            <p className="text-[11px] text-slate-600 mb-6 font-light leading-relaxed">
              Adjust variables below to simulate underwriter yield spreads and resulting leverage coverage to evaluate debt service limits.
            </p>

            <div className="space-y-6">
              {/* Variable 1: 3-Month Euribor Rate slider */}
              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <span className="text-slate-700 font-bold">3M-Euribor Rate (%)</span>
                  <span className="font-mono text-blue-850 font-black">{euribor.toFixed(2)}%</span>
                </div>
                <input
                  id="euribor-slider"
                  type="range"
                  min="0"
                  max="5.5"
                  step="0.05"
                  value={euribor}
                  onChange={(e) => setEuribor(parseFloat(e.target.value))}
                  className="w-full accent-slate-900 bg-slate-200 h-1.5 rounded appearance-none cursor-pointer border border-slate-300"
                />
                <div className="flex justify-between text-[9px] text-slate-505 font-mono mt-1">
                  <span>0.00%</span>
                  <span className="text-blue-800 bg-blue-50 px-1 border border-blue-200 rounded font-semibold">Floor Limit: 2.25%</span>
                  <span>5.50%</span>
                </div>
              </div>

              {/* Variable 2: Drawdown Amount slider */}
              <div>
                <div className="flex justify-between items-center text-xs mb-2">
                  <span className="text-slate-700 font-bold font-semibold">Simulated Debt Level</span>
                  <span className="font-mono text-blue-800 font-black">€{simulatedFacility.toFixed(1)}m</span>
                </div>
                <input
                  id="debt-slider"
                  type="range"
                  min="5.0"
                  max="16.0"
                  step="0.1"
                  value={simulatedFacility}
                  onChange={(e) => setSimulatedFacility(parseFloat(e.target.value))}
                  className="w-full accent-slate-900 bg-slate-200 h-1.5 rounded appearance-none cursor-pointer border border-slate-300"
                />
                <div className="flex justify-between text-[9px] text-slate-500 font-mono mt-1">
                  <span>€5.0m</span>
                  <span className="text-emerald-800 bg-emerald-55 px-1 border border-emerald-200 rounded font-bold">Facility Limit €14.5m</span>
                  <span>€16.0m</span>
                </div>
              </div>
            </div>

            {/* Simulated Yield Output Indicator */}
            <div className="mt-8 bg-white border-2 border-slate-900 rounded-none p-4 grid grid-cols-2 gap-4 shadow-sm">
              <div className="flex flex-col">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold flex items-center">
                  <Percent className="h-3 w-3 text-slate-900 mr-1" /> Blended Coupon
                </span>
                <span className="text-xl font-bold font-serif text-slate-950 italic mt-1">
                  {totalInterest.toFixed(2)}%
                </span>
                <span className="text-[9px] text-slate-500 mt-1 leading-tight">
                  {MARGIN.toFixed(1)}% margin + {calculatedEuribor.toFixed(2)}% Euribor
                </span>
              </div>
              <div className="flex flex-col border-l border-slate-900 pl-4">
                <span className="text-[9px] uppercase tracking-wider text-slate-500 font-mono font-bold flex items-center">
                  <TrendingUp className="h-3 w-3 text-blue-800 mr-1" /> Leverage Delta
                </span>
                <span className="text-xl font-bold font-serif text-blue-800 italic mt-1">
                  {calculatedLTC.toFixed(1)}%
                </span>
                <span className="text-[9px] text-slate-500 mt-1 leading-tight">
                  LTC (Post-GDV LTGDV: <span className="text-slate-900 font-bold">{calculatedLTGDV.toFixed(1)}%</span>)
                </span>
              </div>
            </div>

            {/* Warn and verification panel */}
            <div className="mt-4 p-2.5 rounded-none border border-amber-300 bg-amber-50 text-[10px] text-amber-900 leading-normal">
              {calculatedLTC > 70.1 || calculatedLTGDV > 68.4 ? (
                <p>
                  ⚠️ <strong>Covenant alert:</strong> Simulating debt levels beyond the €14.5m ceiling breaches the structured policy underwriting of 70.1% LTC / 68.4% LTGDV.
                </p>
              ) : (
                <p>
                  ✅ <strong>Strict Compliance:</strong> Currently under the underwriting parameter ceilings (70.1% LTC / 68.4% Loan-To-GDV limit). Safe.
                </p>
              )}
            </div>
          </div>

          {/* Underwriting Core Thesis Badge */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-4 flex items-center space-x-3.5 shadow-sm">
            <div className="p-3 bg-blue-50 border border-blue-200 rounded-none text-blue-800 shrink-0">
              <BarChart3 className="h-5 w-5 text-blue-800" />
            </div>
            <div>
              <h4 className="text-xs font-black text-slate-950 uppercase tracking-wider">LTC Underwriting Buffer</h4>
              <p className="text-[10px] text-slate-655 leading-normal mt-0.5">
                Sponsor Refumo contributes €6.0m upfront cash equity (29.9% of total development cost), establishing a robust protective equity cushion.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
