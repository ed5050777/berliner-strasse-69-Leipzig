import { useState } from 'react';
import { Eye, ShieldAlert, Layers, Home, Info, HelpCircle } from 'lucide-react';

export default function AssetDescriptionSlide() {
  const [activeAspect, setActiveAspect] = useState<'facade' | 'interior' | 'extension'>('facade');
  const [showFinished, setShowFinished] = useState<boolean>(true);

  // Define details for each aspect
  const aspectData = {
    facade: {
      title: 'Historical Masonry Facade Restoration',
      description: 'Careful restoration of the century-old decorative brick masonry structure. This retains the iconic industrial aesthetic characteristic of northern Leipzig while fully modernizing thermal insulation and masonry support to conform to EU corporate standards.',
      beforeImg: '/src/assets/images/historic_blueprint_1782166860225.jpg',
      afterImg: '/src/assets/images/berliner_restored_1782166827049.jpg',
      specs: [
        { label: 'Listed Status', value: 'Denkmalschutz (Heritage listed)' },
        { label: 'Masonry Material', value: 'Leipzig yellow brick & iron cladding' },
        { label: 'Thermal Shielding', value: 'High-performance invisible internal insulation' },
      ],
    },
    interior: {
      title: 'Modular Partitioning & Plate Reinforcement',
      description: 'The massive, open 8,700 sqm internal structural concrete grid allows high-speed modular drywall partition layout. Highly efficient modular rooms are fabricated off-site in controlled factory conditions, matching precise acoustic ceilings and insulation standards dry-placed in weeks.',
      beforeImg: '/src/assets/images/interior_before_1782166844126.jpg',
      afterImg: 'https://picsum.photos/seed/renderinterior/800/600', // high quality placeholder for generic hotel interior
      specs: [
        { label: 'Concrete Columns', value: 'Reinforced 1890 iron rivets' },
        { label: 'Modular Fabrication', value: '237 high-efficiency keys' },
        { label: 'Acoustic Rating', value: 'Superior Rwp 54dB compliance' },
      ],
    },
    extension: {
      title: 'Modern Rooftop & Rear Extensions',
      description: 'Addition of an elegantly integrated 1,704 sqm modern extension and glass penthouse level. This structure houses executive hotel offices, public conference hubs, and panoramic restaurant seating, increasing total usable Net Internal Area (NIA) to 10,404 sqm.',
      beforeImg: '/src/assets/images/historic_blueprint_1782166860225.jpg',
      afterImg: '/src/assets/images/berliner_restored_1782166827049.jpg', // also can serve as modern reference
      specs: [
        { label: 'Usable Ext Area', value: '+ 1,704 sqm Net Area' },
        { label: 'Structural Type', value: 'Lightweight timber & steel hybrid' },
        { label: 'Pre-let Status', value: '100% pre-let to Ligula Group' },
      ],
    },
  };

  const current = aspectData[activeAspect];

  return (
    <div className="w-full text-slate-950 space-y-6">
      {/* Header section */}
      <div>
        <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
          <span className="text-blue-800 font-mono">02.</span>
          <span>Asset Description & Physical Transformation</span>
        </h2>
        <p className="text-xs text-slate-500 font-light mt-0.5">
          Denkmalschutz heritage architecture paired with precision modular off-site construction logic.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Aspect Selector and Specifications (Left 5 Cols) */}
        <div className="lg:col-span-5 space-y-5">
          {/* Tabs */}
          <div className="bg-slate-100 border-2 border-slate-900 rounded-none p-1.5 flex space-x-1">
            <button
              onClick={() => setActiveAspect('facade')}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-none transition-all cursor-pointer ${
                activeAspect === 'facade'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-705 hover:text-slate-950 hover:bg-slate-200'
              }`}
            >
              Exterior Facade
            </button>
            <button
              onClick={() => setActiveAspect('interior')}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-none transition-all cursor-pointer ${
                activeAspect === 'interior'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-705 hover:text-slate-950 hover:bg-slate-200'
              }`}
            >
              Internal Floorplates
            </button>
            <button
              onClick={() => setActiveAspect('extension')}
              className={`flex-1 text-center py-2 text-xs font-bold rounded-none transition-all cursor-pointer ${
                activeAspect === 'extension'
                  ? 'bg-slate-900 text-white shadow-sm'
                  : 'text-slate-705 hover:text-slate-950 hover:bg-slate-200'
              }`}
            >
              Rooftop & Extensions
            </button>
          </div>

          {/* Underwriting asset details card */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-4">
            <h3 className="text-lg font-bold text-slate-950 tracking-tight font-serif border-b-2 border-slate-900 pb-3">
              {current.title}
            </h3>
            
            <p className="text-xs text-slate-700 font-normal leading-relaxed">
              {current.description}
            </p>

            {/* Micro specifications table */}
            <div className="pt-2">
              <span className="text-[10px] uppercase font-mono text-slate-500 tracking-wider font-bold">Asset Specifications</span>
              <div className="mt-2 divide-y divide-slate-100 border-t border-b border-slate-200">
                {current.specs.map((spec, i) => (
                  <div key={i} className="flex justify-between py-2.5 text-xs">
                    <span className="text-slate-600 font-light">{spec.label}</span>
                    <span className="font-mono text-slate-950 font-bold">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modular Logistics Note */}
            <div className="p-3 bg-amber-50 border border-amber-200 rounded-none flex items-start space-x-2.5 text-[11px] text-amber-900 leading-normal">
              <ShieldAlert className="h-4 w-4 shrink-0 text-amber-800 mt-0.5" />
              <p>
                <strong>Heritage Restraints:</strong> Building layout protected by Saxon conservation authorities. Staged deliveries under Modular Construction Logistics plan are fully approved under planning consent.
              </p>
            </div>
          </div>
        </div>

        {/* Visual transformation slider panel (Right 7 Cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col space-y-4">
          <div className="flex justify-between items-center bg-slate-100 px-4 py-3 rounded-none border border-slate-350">
            <span className="text-xs text-slate-900 font-bold flex items-center space-x-2">
              <Layers className="h-4 w-4 text-blue-800" />
              <span>Physical Conversion Visualizer</span>
            </span>
            
            {/* Interactive Toggle Button */}
            <button
              onClick={() => setShowFinished(!showFinished)}
              className="flex items-center space-x-2 text-xs font-bold px-3.5 py-1.5 rounded-none bg-white border-2 border-slate-900 text-slate-900 hover:bg-slate-50 shadow-[1px_1px_0px_0px_rgba(15,23,42,1)] transition-all active:translate-y-0.5 cursor-pointer"
            >
              <Eye className="h-3.5 w-3.5 text-blue-800" />
              <span>
                Show: {showFinished ? 'Completed Rendering' : 'Current Shell Blueprint'}
              </span>
            </button>
          </div>

          {/* Interactive Rendering Frame */}
          <div className="aspect-[4/3] rounded-none overflow-hidden border border-slate-300 bg-slate-900 relative group">
            <img
              src={showFinished ? current.afterImg : current.beforeImg}
              alt="Asset physical state rendering"
              className="w-full h-full object-cover transition-transform duration-75 hover:scale-101"
              referrerPolicy="no-referrer"
            />
            
            {/* Badges on picture */}
            <div className="absolute top-4 left-4 bg-slate-950/90 px-3 py-1.5 rounded-none border border-white/20 text-[10px] font-mono tracking-wider flex items-center space-x-2">
              <span className={`h-2.5 w-2.5 rounded-full ${showFinished ? 'bg-emerald-400' : 'bg-orange-500'}`}></span>
              <span className="text-white uppercase font-bold">
                {showFinished ? 'Proposed Render / Completed' : 'As-Is Shell Blueprint'}
              </span>
            </div>

            {/* Quick Helper Overlay */}
            <div className="absolute bottom-4 inset-x-4 bg-slate-950/95 p-3.5 rounded-none border border-white/20 text-[11px] text-slate-200 font-light flex justify-between items-center">
              <span className="flex items-center text-slate-100">
                <Home className="h-3.5 w-3.5 text-blue-300 mr-1.5" />
                Hotel Category: 3-Star Plus Business / Boardinghouse (237 Rooms)
              </span>
              <span className="font-mono text-white font-bold bg-white/10 px-1.5 py-0.5 border border-white/5">
                Total Area: 10,404 m²
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
