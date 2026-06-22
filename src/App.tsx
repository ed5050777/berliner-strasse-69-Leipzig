import { useState, useEffect } from 'react';
import { SLIDES } from './data';
import { SlideId } from './types';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Layout, 
  Presentation, 
  Download, 
  TrendingUp, 
  ShieldAlert, 
  HelpCircle,
  Sparkles,
  Award
} from 'lucide-react';

// Slide Component Imports
import TitleSlide from './components/Slides/TitleSlide';
import ExecutiveSummarySlide from './components/Slides/ExecutiveSummarySlide';
import AssetDescriptionSlide from './components/Slides/AssetDescriptionSlide';
import LocationAnalysisSlide from './components/Slides/LocationAnalysisSlide';
import MarketRationaleSlide from './components/Slides/MarketRationaleSlide';
import SponsorProfileSlide from './components/Slides/SponsorProfileSlide';
import TenantStructureSlide from './components/Slides/TenantStructureSlide';
import RiskMitigationSlide from './components/Slides/RiskMitigationSlide';
import DueDiligenceSlide from './components/Slides/DueDiligenceSlide';

export default function App() {
  const [currentSlideId, setCurrentSlideId] = useState<SlideId>('title');
  const [viewMode, setViewMode] = useState<'slides' | 'memorandum'>('slides');
  const [localTime, setLocalTime] = useState<string>('');

  // Clock management
  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setLocalTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' ' + now.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }));
    };
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Slide navigation
  const currentSlideIndex = SLIDES.findIndex(slide => slide.id === currentSlideId);

  const handleNext = () => {
    if (currentSlideIndex < SLIDES.length - 1) {
      setCurrentSlideId(SLIDES[currentSlideIndex + 1].id);
    }
  };

  const handlePrev = () => {
    if (currentSlideIndex > 0) {
      setCurrentSlideId(SLIDES[currentSlideIndex - 1].id);
    }
  };

  // Keyboard navigation support for presentation mode
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (viewMode !== 'slides') return;
      if (e.key === 'ArrowRight' || e.key === ' ') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSlideId, viewMode]);

  // Render active slide
  const renderSlideContent = () => {
    switch (currentSlideId) {
      case 'title':
        return <TitleSlide onNext={handleNext} />;
      case 'exec-summary':
        return <ExecutiveSummarySlide onNext={handleNext} />;
      case 'asset-description':
        return <AssetDescriptionSlide />;
      case 'location-analysis':
        return <LocationAnalysisSlide />;
      case 'market-rationale':
        return <MarketRationaleSlide />;
      case 'sponsor-profile':
        return <SponsorProfileSlide />;
      case 'tenant-structure':
        return <TenantStructureSlide />;
      case 'risk-mitigation':
        return <RiskMitigationSlide />;
      case 'due-diligence':
        return <DueDiligenceSlide />;
      default:
        return <TitleSlide onNext={handleNext} />;
    }
  };

  return (
    <div id="underwriting-deck-root" className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans selection:bg-slate-900 selection:text-white antialiased">
      
      {/* Institutional Header branding bar */}
      <header className="border-b-2 border-slate-900 bg-white px-6 py-4.5 flex flex-col sm:flex-row items-center justify-between gap-4 sticky top-0 z-50 shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="flex flex-col items-start">
            <div className="inline-flex items-center space-x-1.5">
              <span className="text-sm font-extrabold uppercase tracking-widest text-slate-950 font-display border-r-2 border-slate-900 pr-2">
                REFUMO
              </span>
              <span className="text-[10px] font-mono tracking-widest text-slate-500 font-semibold">
                INVESTMENTS
              </span>
            </div>
            <span className="text-[10px] text-slate-500 font-light mt-0.5">
              Berliner Straße 69 / Private Credit Syndicates
            </span>
          </div>
        </div>

        {/* Real-time Human Clock */}
        <div className="flex items-center space-x-6">
          <div className="hidden md:flex items-center space-x-2 text-[10px] font-mono text-slate-705 bg-slate-100 px-3 py-1.5 rounded border border-slate-300">
            <Clock className="h-3.5 w-3.5 text-slate-900 animate-pulse" />
            <span className="text-slate-900 font-semibold">{localTime || '22:18:22 UTC'}</span>
          </div>

          {/* Mode switch - Slide versus Executive Memo */}
          <div className="flex bg-slate-100 border border-slate-300 rounded p-1">
            <button
              onClick={() => setViewMode('slides')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'slides'
                  ? 'bg-slate-900 text-white shadow-none'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Presentation className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Presentation Deck</span>
            </button>
            <button
              onClick={() => setViewMode('memorandum')}
              className={`flex items-center space-x-1 px-3 py-1.5 rounded text-xs font-bold transition-all cursor-pointer ${
                viewMode === 'memorandum'
                  ? 'bg-slate-900 text-white shadow-none'
                  : 'text-slate-600 hover:text-slate-950'
              }`}
            >
              <Layout className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Executive Mo. Dashboard</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 flex flex-col justify-center">
        
        {viewMode === 'slides' ? (
          /* Presentation Mode */
          <div className="space-y-6 flex flex-col justify-between h-full">
            
            {/* Quick Slide Bullet Navigation Header */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-3 rounded-none border-2 border-slate-900 shadow-sm">
              <div className="text-xs font-mono text-slate-600 flex items-center space-x-2">
                <span className="text-slate-950 font-bold bg-slate-100 px-2 py-0.5 rounded-none border border-slate-300">
                  Slide {currentSlideIndex + 1} of {SLIDES.length}
                </span>
                <span className="text-slate-900 font-bold">{SLIDES[currentSlideIndex].title}</span>
              </div>
              
              {/* Slide circles */}
              <div className="flex space-x-1.5">
                {SLIDES.map((slide, index) => (
                  <button
                    key={slide.id}
                    onClick={() => setCurrentSlideId(slide.id)}
                    className={`h-2.5 rounded-none transition-all cursor-pointer border border-slate-900 ${
                      index === currentSlideIndex
                        ? 'w-6 bg-slate-900'
                        : 'w-2.5 bg-slate-100 hover:bg-slate-400'
                    }`}
                    title={slide.title}
                  />
                ))}
              </div>
            </div>

            {/* Slide Body Frame with enter/exit transition animation */}
            <div className="relative min-h-[580px] bg-white rounded-none border-2 border-slate-900 p-4 sm:p-8 flex items-center shadow-[4px_4px_0px_0px_rgba(15,23,42,1)]">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlideId}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="w-full"
                >
                  {renderSlideContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Slide footer controls */}
            <div className="flex items-center justify-between bg-white py-4 px-6 rounded-none border-2 border-slate-900">
              <span className="text-[10px] text-slate-600 font-mono tracking-widest uppercase font-semibold">
                Underwriting memorandum / Leipzig Node
              </span>
              
              {/* Previous / Next buttons */}
              <div className="flex items-center space-x-2.5">
                <button
                  onClick={handlePrev}
                  disabled={currentSlideIndex === 0}
                  className={`p-2 rounded-none border-2 border-slate-900 transition-all cursor-pointer ${
                    currentSlideIndex === 0
                      ? 'bg-slate-50 text-slate-300 cursor-not-allowed opacity-40'
                      : 'bg-white text-slate-950 hover:bg-slate-100 hover:shadow-sm active:translate-y-0.5'
                  }`}
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <span className="text-xs font-mono text-slate-700 font-bold select-none">
                  {currentSlideIndex + 1} / {SLIDES.length}
                </span>
                <button
                  onClick={handleNext}
                  disabled={currentSlideIndex === SLIDES.length - 1}
                  className={`p-2 rounded-none border-2 border-slate-900 transition-all cursor-pointer ${
                    currentSlideIndex === SLIDES.length - 1
                      ? 'bg-slate-50 text-slate-300 cursor-not-allowed opacity-40'
                      : 'bg-white text-slate-950 hover:bg-slate-100 hover:shadow-sm active:translate-y-0.5'
                  }`}
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

          </div>
        ) : (
          /* One-Page Unified Institutional Underwriting Memorandum Dashboard */
          <div className="space-y-8 pb-10">
            <div className="bg-slate-900 text-white p-6 rounded-none border-4 border-slate-950 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shadow-sm">
              <div>
                <span className="text-[10px] uppercase font-mono tracking-widest text-blue-300 font-bold bg-white/10 px-2.5 py-1 rounded">
                  Credit Committee Briefing View
                </span>
                <h2 className="text-2xl font-bold font-serif text-white mt-1.5">
                  Berliner Straße 69: Unified Underwriting Package
                </h2>
                <p className="text-xs text-slate-350 font-light mt-0.5 max-w-xl">
                  Sovereign dossier of development metrics, legal covenants, and third-party reliance network of Refumo Investments.
                </p>
              </div>
              <button
                onClick={() => window.print()}
                className="flex items-center space-x-2 bg-white hover:bg-slate-100 font-bold text-xs py-2.5 px-4 rounded-none border-2 border-slate-900 text-slate-900 shadow-[2px_2px_0px_0px_rgba(255,255,255,0.8)] transform active:scale-95 transition-all cursor-pointer"
              >
                <Download className="h-3.5 w-3.5 text-slate-900" />
                <span>Export Underwriting Memorandum</span>
              </button>
            </div>

            {/* Quick Credit Overview stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block">Core Debt Limit</span>
                  <span className="text-2xl font-black text-slate-900 font-serif italic block mt-1">€14.50m</span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono mt-2 pt-2 border-t border-slate-100">Tranche A Refi + Tranche B Capex</p>
              </div>
              <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block">Pricing Spread</span>
                  <span className="text-2xl font-black text-slate-900 font-serif italic block mt-1">&gt;12.00%</span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono mt-2 pt-2 border-t border-slate-100">Margin 10.0% + 2.25% Euribor floor</p>
              </div>
              <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block">Loan-To-Cost (LTC)</span>
                  <span className="text-2xl font-black text-slate-900 font-serif italic block mt-1">&lt;70.1%</span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono mt-2 pt-2 border-t border-slate-100">GDC Limit pool: €20.5m GDC</p>
              </div>
              <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-blue-800 block">Off-Taker Rent</span>
                  <span className="text-2xl font-black text-emerald-800 font-serif italic block mt-1">€1.905m net p.a.</span>
                </div>
                <p className="text-[10px] text-slate-500 font-mono mt-2 pt-2 border-t border-slate-100">20-year absolute lease (Ligula)</p>
              </div>
            </div>

            {/* Structured Module Bento Grid layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* Financial sandboxes & Asset properties (Left 6 Cols) */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4 text-blue-800 border-b-2 border-slate-900 pb-1.5 font-display">Module A: Economic Parameters</h3>
                  <ExecutiveSummarySlide onNext={() => {}} />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4 text-blue-800 border-b-2 border-slate-900 pb-1.5 font-display">Module B: Physical Transformations</h3>
                  <AssetDescriptionSlide />
                </div>
              </div>

              {/* Locations, CPs, and reliance networks (Right 6 Cols) */}
              <div className="lg:col-span-6 space-y-8">
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4 text-blue-800 border-b-2 border-slate-900 pb-1.5 font-display">Module C: Conditions precedent checks</h3>
                  <RiskMitigationSlide />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4 text-blue-800 border-b-2 border-slate-900 pb-1.5 font-display">Module D: Location Radar demand</h3>
                  <LocationAnalysisSlide />
                </div>
                <div>
                  <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] mb-4 text-blue-800 border-b-2 border-slate-900 pb-1.5 font-display">Module E: Independent Reliance network</h3>
                  <DueDiligenceSlide />
                </div>
              </div>

            </div>

            {/* Legalese disclaimers print segment */}
            <div className="bg-slate-100 border-2 border-slate-900 p-6 rounded-none text-[10px] text-slate-700 font-light space-y-3.5 border-t-4 border-t-slate-950 print:bg-white print:text-black shadow-sm">
              <h4 className="font-bold uppercase tracking-widest text-slate-900 font-mono text-[9px] border-b border-slate-350 pb-2 text-center">
                Institutional Private Credit Disclaimer Panel
              </h4>
              <p className="leading-relaxed text-center max-w-3xl mx-auto">
                Provided on a strictly private and confidential basis for institutional real estate credit committee eyes only. Not a solicitation to deal or offer. The information contained herein has been underwritten using independent Legal, Technical, and Valuation counsels. Underwriter metrics can change subject to macroeconomic Euribor parameters and municipal planning certificates. Past performance by Refumo capital partners is not indicative of future yield trends.
              </p>
            </div>
          </div>
        )}

      </main>

      {/* Corporate underwriting footnotes */}
      <footer className="border-t-2 border-slate-900 bg-white py-4 px-6 text-center text-[10px] text-slate-600 flex flex-col sm:flex-row justify-between items-center gap-2 font-mono">
        <span>
          Refumo Investments SPV GmbH © 2026. All Rights Reserved. Private & Confidential.
        </span>
        <span className="text-blue-800 font-bold flex items-center gap-1">
          <Award className="h-3.5 w-3.5 inline text-blue-800" /> 3-Star Plus Heritage Hotel Redevelopment Project - Leipzig
        </span>
      </footer>
    </div>
  );
}
