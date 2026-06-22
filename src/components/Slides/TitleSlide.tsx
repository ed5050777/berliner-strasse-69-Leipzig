import { motion } from 'motion/react';
import { ShieldCheck, Calendar, Briefcase, ChevronRight } from 'lucide-react';

interface TitleSlideProps {
  onNext: () => void;
}

export default function TitleSlide({ onNext }: TitleSlideProps) {
  return (
    <div className="w-full h-full min-h-[580px] grid grid-cols-1 lg:grid-cols-12 rounded-none overflow-hidden border-2 border-slate-900 bg-white relative">
      {/* Absolute Header Ribbon */}
      <div className="absolute top-6 left-8 flex items-center space-x-3 z-10">
        <span className="h-2 w-2 rounded-full bg-slate-900"></span>
        <span className="text-[10px] uppercase tracking-widest font-mono text-slate-800 font-bold bg-slate-100 px-2 py-0.5 border border-slate-300">
          Private & Confidential
        </span>
      </div>

      {/* Underwriting Narrative Content (Left Panel) */}
      <div className="lg:col-span-7 p-8 lg:p-14 flex flex-col justify-between z-10 relative">
        <div className="mt-8">
          <div className="inline-flex items-center space-x-2 px-3 py-1 bg-blue-50 border border-blue-200 mb-6">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600"></span>
            <span className="text-xs text-blue-800 font-bold uppercase tracking-wider">Underwriting Memorandum</span>
          </div>

          <h1 className="text-4xl lg:text-5xl font-black font-serif leading-[1.1] text-slate-950 tracking-tight mb-2">
            Berliner Straße 69
          </h1>
          <p className="text-xl font-bold text-blue-800 mb-6 font-serif italic">
            Leipzig, Germany / Senior Development Finance
          </p>

          <p className="text-sm lg:text-base text-slate-700 font-normal leading-relaxed max-w-xl mb-10">
            A €14.5m senior debt facility supporting the fully-permitted heritage conversion of a landmark listed building into a high-efficiency 237-room hotel, pre-leased to Swedish powerhouse operator Ligula Hospitality Group on a 20-year fully indexed covenant.
          </p>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-3 gap-4 border-t-2 border-b-2 border-slate-900 py-6 max-w-lg mb-10">
            <div>
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-1 font-bold">Facility Size</p>
              <p className="text-2xl font-bold text-slate-950 font-serif italic tracking-tight">€14.5m</p>
            </div>
            <div className="border-l border-slate-300 pl-4">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-1 font-bold">Term</p>
              <p className="text-2xl font-bold text-slate-950 font-serif italic tracking-tight">24 mos</p>
            </div>
            <div className="border-l border-slate-300 pl-4 border-r-0">
              <p className="text-[10px] text-slate-500 uppercase tracking-widest font-mono mb-1 font-bold">Target Yield</p>
              <p className="text-2xl font-bold text-blue-800 font-serif italic tracking-tight">&gt;12.00%</p>
            </div>
          </div>
        </div>

        {/* Sponsor Credit & Nav */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 border-t border-slate-200 pt-6">
          <div>
            <p className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">Proposed Sponsor</p>
            <p className="text-sm font-bold text-slate-950 tracking-wide font-serif">Refumo Investments</p>
          </div>
          <button
            onClick={onNext}
            className="group flex items-center justify-center space-x-2 bg-slate-900 hover:bg-slate-800 active:translate-y-0.5 text-white font-bold text-sm px-6 py-3 rounded-none border border-slate-950 transition-all cursor-pointer shadow-[2px_2px_0px_0px_rgba(30,64,175,1)]"
          >
            <span>Begin Presentation</span>
            <ChevronRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform text-white" />
          </button>
        </div>
      </div>

      {/* Visual Collateral & Layout (Right Panel) */}
      <div className="lg:col-span-5 relative bg-slate-100 h-[300px] lg:h-auto border-t lg:border-t-0 lg:border-l border-slate-300 overflow-hidden group">
        {/* Layered Architectural Blueprint Backdrop */}
        <div className="absolute inset-0 opacity-10 pointer-events-none bg-[linear-gradient(rgba(15,23,42,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.1)_1px,transparent_1px)] bg-[size:16px_16px]"></div>
        
        <img
          src="/src/assets/images/berliner_restored_1782166827049.jpg"
          alt="Berliner Straße 69 Historic Restorations"
          className="w-full h-full object-cover object-center absolute inset-0 mix-blend-luminosity hover:mix-blend-normal transition-all duration-1000 scale-102 hover:scale-100"
          referrerPolicy="no-referrer"
        />
        
        {/* Shadow overlays */}
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-slate-100/10 via-slate-100/5 to-transparent"></div>
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-slate-100/10 to-transparent hidden lg:block"></div>

        {/* Floating Underwriting Shield */}
        <div className="absolute bottom-8 right-8 bg-white rounded-none p-4 border-2 border-slate-900 max-w-xs shadow-[3px_3px_0px_0px_rgba(15,23,42,1)] flex items-start space-x-3">
          <div className="p-2 bg-blue-50 border border-blue-200 rounded-none text-blue-850">
            <ShieldCheck className="h-5 w-5 text-blue-800" />
          </div>
          <div>
            <h4 className="text-xs font-black text-slate-950 uppercase tracking-wider mb-0.5">Asset Security</h4>
            <p className="text-[11px] text-slate-650 font-normal leading-normal">
              1st-ranking land charge with structural collateral warranties. Listed heritage backing.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
