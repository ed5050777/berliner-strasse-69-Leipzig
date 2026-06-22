import { useState } from 'react';
import { CONDITIONS_PRECEDENT } from '../../data';
import { CPItem } from '../../types';
import { ShieldCheck, Lock, Unlock, CheckSquare, Square, RefreshCcw, Landmark, Settings, Flame } from 'lucide-react';

export default function RiskMitigationSlide() {
  const [cps, setCps] = useState<CPItem[]>(CONDITIONS_PRECEDENT);

  // Toggle checklist item state
  const handleToggleCP = (id: string) => {
    setCps(prevCps =>
      prevCps.map(cp => (cp.id === id ? { ...cp, verified: !cp.verified } : cp))
    );
  };

  // Reset states
  const handleReset = () => {
    setCps(CONDITIONS_PRECEDENT);
  };

  // Evaluate gates
  const gate1Items = cps.filter(c => c.gateOrder === 1);
  const gate2Items = cps.filter(c => c.gateOrder === 2);
  const gate3Items = cps.filter(c => c.gateOrder === 3);
  const gate4Items = cps.filter(c => c.gateOrder === 4);

  const gate1Complete = gate1Items.every(i => i.verified);
  const gate2Complete = gate2Items.every(i => i.verified);
  const gate3Complete = gate3Items.every(i => i.verified);
  const gate4Complete = gate4Items.every(i => i.verified);

  // Refinance Facility A Unlocks when Gate 1 & 2 are valid
  const facilityAUnlocked = gate1Complete && gate2Complete;
  // Capex Facility B Unlocks when all gates are valid
  const facilityBUnlocked = facilityAUnlocked && gate3Complete && gate4Complete;

  return (
    <div className="w-full text-slate-950 space-y-6">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
            <span className="text-blue-850 font-mono">03.</span>
            <span>Conditions Precedent & Risk Gating</span>
          </h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Interactive closing gating matrix. Tick items to unlock the Refinancing (Tranche A) and Capex (Tranche B) facilities.
          </p>
        </div>
        
        <button
          onClick={handleReset}
          className="flex items-center space-x-1.5 px-3.5 py-2 text-xs text-slate-900 border-2 border-slate-900 rounded-none hover:bg-slate-50 bg-white font-bold shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] transition-all cursor-pointer"
        >
          <RefreshCcw className="h-3.5 w-3.5 text-blue-800" />
          <span>Reset to Baseline</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        
        {/* CP Gated list framework (Left 8 Cols) */}
        <div className="lg:col-span-8 bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-6">
          
          {/* Gate 1 & 2 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* GATE 1 PANEL */}
            <div className={`p-4 rounded-none border-2 transition-all ${
              gate1Complete ? 'bg-emerald-50/50 border-emerald-800' : 'bg-slate-50 border-slate-350'
            }`}>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-300 mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Gate 01 / Phase 1</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-none border ${
                  gate1Complete ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-slate-200 text-slate-600 border-slate-300'
                }`}>
                  {gate1Complete ? 'Verified' : 'Pending'}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-950 tracking-wide uppercase mb-3 font-serif">Legal & Structural Integrity</h4>
              
              <div className="space-y-2.5">
                {gate1Items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleToggleCP(item.id)}
                    className="w-full text-left flex items-start space-x-2.5 p-2 rounded-none hover:bg-slate-100 transition-colors cursor-pointer group"
                  >
                    {item.verified ? (
                      <CheckSquare className="h-4.5 w-4.5 text-blue-800 shrink-0 select-none" />
                    ) : (
                      <Square className="h-4.5 w-4.5 text-slate-400 shrink-0 select-none group-hover:text-blue-800" />
                    )}
                    <div className="text-xs">
                      <p className={`font-bold ${item.verified ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-550 font-light mt-0.5 leading-relaxed">{item.notes}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* GATE 2 PANEL */}
            <div className={`p-4 rounded-none border-2 transition-all ${
              gate2Complete ? 'bg-emerald-50/50 border-emerald-800' : 'bg-slate-50 border-slate-350'
            }`}>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-300 mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Gate 02 / Phase 1</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-none border ${
                  gate2Complete ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-slate-200 text-slate-600 border-slate-300'
                }`}>
                  {gate2Complete ? 'Verified' : 'Pending'}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-950 tracking-wide uppercase mb-3 font-serif">Planning & Valuation</h4>
              
              <div className="space-y-2.5">
                {gate2Items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleToggleCP(item.id)}
                    className="w-full text-left flex items-start space-x-2.5 p-2 rounded-none hover:bg-slate-100 transition-colors cursor-pointer group"
                  >
                    {item.verified ? (
                      <CheckSquare className="h-4.5 w-4.5 text-blue-800 shrink-0 select-none" />
                    ) : (
                      <Square className="h-4.5 w-4.5 text-slate-400 shrink-0 select-none group-hover:text-blue-800" />
                    )}
                    <div className="text-xs">
                      <p className={`font-bold ${item.verified ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-550 font-light mt-0.5 leading-relaxed">{item.notes}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Gate 3 & 4 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* GATE 3 PANEL */}
            <div className={`p-4 rounded-none border-2 transition-all ${
              gate3Complete ? 'bg-emerald-50/50 border-emerald-800' : 'bg-slate-50 border-slate-350'
            }`}>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-300 mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Gate 03 / Phase 2</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-none border ${
                  gate3Complete ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-slate-200 text-slate-600 border-slate-300'
                }`}>
                  {gate3Complete ? 'Verified' : 'Pending'}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-950 tracking-wide uppercase mb-3 font-serif">Execution & Revenue Lock</h4>
              
              <div className="space-y-2.5">
                {gate3Items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleToggleCP(item.id)}
                    className="w-full text-left flex items-start space-x-2.5 p-2 rounded-none hover:bg-slate-100 transition-colors cursor-pointer group"
                  >
                    {item.verified ? (
                      <CheckSquare className="h-4.5 w-4.5 text-blue-800 shrink-0 select-none" />
                    ) : (
                      <Square className="h-4.5 w-4.5 text-slate-400 shrink-0 select-none group-hover:text-blue-800" />
                    )}
                    <div className="text-xs">
                      <p className={`font-bold ${item.verified ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-550 font-light mt-0.5 leading-relaxed">{item.notes}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* GATE 4 PANEL */}
            <div className={`p-4 rounded-none border-2 transition-all ${
              gate4Complete ? 'bg-emerald-50/50 border-emerald-800' : 'bg-slate-50 border-slate-350'
            }`}>
              <div className="flex justify-between items-center pb-2.5 border-b border-slate-300 mb-3">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-widest">Gate 04 / Phase 2</span>
                <span className={`text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-none border ${
                  gate4Complete ? 'bg-emerald-100 text-emerald-900 border-emerald-300' : 'bg-slate-200 text-slate-600 border-slate-300'
                }`}>
                  {gate4Complete ? 'Verified' : 'Pending'}
                </span>
              </div>
              <h4 className="text-xs font-bold text-slate-950 tracking-wide uppercase mb-3 font-serif">Technical & Construction</h4>
              
              <div className="space-y-2.5">
                {gate4Items.map(item => (
                  <button
                    key={item.id}
                    onClick={() => handleToggleCP(item.id)}
                    className="w-full text-left flex items-start space-x-2.5 p-2 rounded-none hover:bg-slate-100 transition-colors cursor-pointer group"
                  >
                    {item.verified ? (
                      <CheckSquare className="h-4.5 w-4.5 text-blue-800 shrink-0 select-none" />
                    ) : (
                      <Square className="h-4.5 w-4.5 text-slate-400 shrink-0 select-none group-hover:text-blue-800" />
                    )}
                    <div className="text-xs">
                      <p className={`font-bold ${item.verified ? 'text-slate-500 line-through' : 'text-slate-900'}`}>
                        {item.title}
                      </p>
                      <p className="text-[10px] text-slate-550 font-light mt-0.5 leading-relaxed">{item.notes}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Dynamic Drawdown Status visualizers (Right 4 Cols) */}
        <div className="lg:col-span-4 flex flex-col justify-between space-y-6">
          
          {/* Tranche A Capital Control */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden flex flex-col justify-between h-[210px]">
            {/* Drawdown Indicator Glow */}
            <div className={`absolute top-0 right-0 h-2 w-full ${facilityAUnlocked ? 'bg-emerald-600' : 'bg-slate-400'}`}></div>

            <div className="space-y-2 mt-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Drawdown Phase A</span>
              <h3 className="text-sm font-bold text-slate-950 flex items-center justify-between font-serif">
                <span>Facility A (Refinancing)</span>
                <span className="font-mono text-blue-800 font-black">€4.3m limit</span>
              </h3>
              <p className="text-[11px] text-slate-600 font-light leading-relaxed">
                Requires absolute completion of both Gate 01 (Legal integrity) and Gate 02 (Zoning & Permits validation).
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Draw Authorization</span>
              <div className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-none text-xs font-bold border ${
                facilityAUnlocked
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-slate-100 text-slate-600 border-slate-300'
              }`}>
                {facilityAUnlocked ? <Unlock className="h-4 w-4 text-emerald-700" /> : <Lock className="h-4 w-4 text-slate-500" />}
                <span>{facilityAUnlocked ? 'UNLOCKED / ACTIVE' : 'LOCKED'}</span>
              </div>
            </div>
          </div>

          {/* Tranche B Capital Control */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] relative overflow-hidden flex flex-col justify-between h-[210px]">
            {/* Drawdown Indicator Glow */}
            <div className={`absolute top-0 right-0 h-2 w-full ${facilityBUnlocked ? 'bg-emerald-600' : 'bg-slate-400'}`}></div>

            <div className="space-y-2 mt-2">
              <span className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold block">Drawdown Phase B</span>
              <h3 className="text-sm font-bold text-slate-950 flex items-center justify-between font-serif">
                <span>Facility B (Capex Tranche)</span>
                <span className="font-mono text-blue-800 font-black">€10.2m limit</span>
              </h3>
              <p className="text-[11px] text-slate-600 font-light leading-relaxed">
                Capex drawdown is fully gated against modular technical staging approvals, contractor DD, and collateral warranties.
              </p>
            </div>

            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              <span className="text-[10px] font-mono text-slate-500 uppercase font-bold">Draw Authorization</span>
              <div className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-none text-xs font-bold border ${
                facilityBUnlocked
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-slate-100 text-slate-600 border-slate-300'
              }`}>
                {facilityBUnlocked ? <Unlock className="h-4 w-4 text-emerald-700" /> : <Lock className="h-4 w-4 text-slate-500" />}
                <span>{facilityBUnlocked ? 'UNLOCKED / ACTIVE' : 'LOCKED'}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
