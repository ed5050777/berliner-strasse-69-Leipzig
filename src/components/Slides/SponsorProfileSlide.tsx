import { useState } from 'react';
import { User, Briefcase, Calendar, ShieldCheck, Map, Building2, Landmark, Trophy, ArrowRight, Sparkles } from 'lucide-react';

export default function SponsorProfileSlide() {
  const [activeProject, setActiveProject] = useState<number>(0);

  // References
  const sponsorTimeline = [
    { year: '1990', event: 'Jürgen A. C. Wilms establishes real estate activities in Saxony.' },
    { year: '1990–2010', event: 'Modernization of ~100 structural multifamily residential properties in Leipzig.' },
    { year: '2010–2018', event: 'Acquisition of primary industrial lands and large-scale B2B commercial parks.' },
    { year: '2019', event: 'Formal consolidation of development platforms under northgate enterprises group AG (NEG AG).' },
    { year: '2023', event: 'Successful design and delivery of the 121-key 4-star Kabelsketal hotel.' },
    { year: 'Q4 2026', event: 'Target launch of 40k sqm GFA secondary hospitality project at Berliner Str. 69a.' },
  ];

  const referenceProjects = [
    {
      title: 'Kabelsketal 4-Star Hotel modernization',
      type: 'Hospitality',
      stats: '121 rooms | 5,395 m² usable area',
      delivered: 'Completed Q4 2023 (Delivered)',
      description: 'Acquisition, deep architectural gutting, and repositioning of a modern commercial hotel structure. Complete upgrade to 4-star premium amenities, pre-let and fully operational.',
      riskAss: 'Demonstrates direct local track-record delivering major hotel brand assets conforming to institutional specifications.',
      img: 'https://picsum.photos/seed/kabelsketal/600/400'
    },
    {
      title: 'Gewerbepark zur A9 Markranstädt',
      type: 'Industrial & B2B Logistics',
      stats: '126,066 m² land area | 166,000 m² usable area',
      delivered: 'Sustained Development Asset',
      description: 'In-place operational industrial logistics park master-planned and expanded. Tapped by major tier-1 automotive logistics and shipping suppliers in the Leipzig hub.',
      riskAss: 'Validates ability to navigate complex German commercial building permissions (Bauordnungsrecht) and long-term land assembly.',
      img: 'https://picsum.photos/seed/markranstadt/600/400'
    },
    {
      title: 'Gewerbepark Leipzig Engelsdorf',
      type: 'Logistics / Business Park',
      stats: '49,221 m² land area | 144,700 m² usable area',
      delivered: 'Master-planned and Repositioned',
      description: 'Repositioning of historical municipal railway works territory into a modern multi-tenant industrial complex. Major local B2B employer base.',
      riskAss: 'Proves high capability in heritage revitalizations, industrial plate clean-ups, and structural infrastructure integration.',
      img: 'https://picsum.photos/seed/engelsdorf/600/400'
    },
  ];

  const proj = referenceProjects[activeProject];

  return (
    <div className="w-full text-slate-950 space-y-6">
      {/* Header section */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-black font-serif tracking-tight text-slate-950 flex items-center space-x-2">
            <span className="text-blue-800 font-mono">07.</span>
            <span>Sponsor Profile: Local Execution & Track Record</span>
          </h2>
          <p className="text-xs text-slate-500 font-light mt-0.5">
            Leadership team and development performance of northgate enterprises group AG (NEG AG).
          </p>
        </div>
        <div className="flex items-center space-x-1.5 bg-blue-50 border border-blue-200 px-3.5 py-1.5 rounded-none text-blue-800 text-[11px] font-mono font-bold">
          <ShieldCheck className="h-4 w-4 text-blue-800" />
          <span>Regional Focus: Active in Leipzig since 1990</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Core Profile Dossier (Left 5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-5">
          <div className="bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] space-y-5">
            {/* Identity Badge */}
            <div className="flex items-center space-x-3 pb-3 border-b border-slate-200">
              <div className="p-3 bg-blue-50 border border-blue-200 text-blue-800 rounded-none shrink-0">
                <Landmark className="h-5.5 w-5.5" />
              </div>
              <div>
                <h3 className="text-[10px] uppercase font-mono tracking-wider text-slate-500 font-bold">Borrower entity</h3>
                <h4 className="text-sm font-bold text-slate-950 tracking-tight font-serif">northgate enterprises group AG</h4>
                <p className="text-[10px] text-slate-550 font-mono font-bold mt-0.5">HRB 35699 Leipzig | Zimmerstraße 3</p>
              </div>
            </div>

            {/* Principal details */}
            <div className="space-y-3.5">
              <div className="flex items-start space-x-2.5">
                <User className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="text-slate-500 font-bold">Managing Director: </span>
                  <strong className="text-slate-950 font-serif">Jürgen A. C. Wilms</strong>
                  <p className="text-[10px] text-slate-650 font-normal mt-0.5 leading-relaxed">
                    Extensive experience in local real estate transactions, planning negotiations, and contractor oversight in eastern Germany.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-2.5">
                <Trophy className="h-4 w-4 text-slate-900 shrink-0 mt-0.5" />
                <div className="text-xs">
                  <span className="text-slate-500 font-bold">Key Track Record: </span>
                  <strong className="text-slate-950 font-serif">~100 local residential renovations</strong>
                  <p className="text-[10px] text-slate-650 font-normal mt-0.5 leading-relaxed">
                    Proven record of restoring complex listed masonry, managing historical facades under Denkmalschutz rules, and modular structural overlays.
                  </p>
                </div>
              </div>
            </div>

            {/* Strategic Underwriting Review */}
            <div className="p-3 rounded-none bg-blue-50 border border-blue-200 text-[11px] text-blue-900 leading-normal font-medium">
              🛡️ <strong>Underwriting Verification:</strong> Clear local zoning and construction track record mitigates standard developer slippage risks and cost creep.
            </div>
          </div>

          {/* Sponsor Timeline Scroll of Performance */}
          <div className="bg-white border-2 border-slate-900 rounded-none p-5 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex-1">
            <h4 className="text-xs font-bold text-slate-950 uppercase tracking-widest mb-3.5 font-display">Development Milestones</h4>
            <div className="space-y-3 max-h-[160px] overflow-y-auto pr-1">
              {sponsorTimeline.map((item, idx) => (
                <div key={idx} className="flex gap-3 text-[10.5px]">
                  <span className="font-mono text-blue-800 font-black w-20 shrink-0">{item.year}</span>
                  <span className="text-slate-700 font-normal leading-relaxed">{item.event}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Selected Project References (Right 7 Cols) */}
        <div className="lg:col-span-7 bg-white border-2 border-slate-900 rounded-none p-6 shadow-[4px_4px_0px_0px_rgba(15,23,42,1)] flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3">
              <h3 className="text-xs font-bold text-slate-950 uppercase tracking-widest flex items-center space-x-2 font-display">
                <Briefcase className="h-4 w-4 text-slate-900" />
                <span>Reference Project Case-Studies</span>
              </h3>
              <span className="text-[10px] font-mono text-slate-500 font-bold">Total: 3 Case Studies</span>
            </div>

            {/* Case selector triggers */}
            <div className="flex space-x-1.5 bg-slate-100 p-1.5 border-2 border-slate-900 rounded-none shadow-[2px_2px_0px_0px_rgba(15,23,42,1)] mb-4">
              {referenceProjects.map((p, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveProject(idx)}
                  className={`flex-1 text-center py-2 text-[10px] font-mono uppercase tracking-wider rounded-none transition-all cursor-pointer font-bold ${
                    activeProject === idx
                      ? 'bg-slate-900 text-white font-extrabold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Project {idx + 1}
                </button>
              ))}
            </div>

            {/* Case Study presentation card */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-5 pt-2">
              {/* Photo Frame */}
              <div className="md:col-span-4 aspect-video md:aspect-auto rounded-none overflow-hidden border-2 border-slate-900 bg-slate-100 relative group">
                <img
                  src={proj.img}
                  alt={proj.title}
                  className="w-full h-full object-cover group-hover:scale-101 transition-transform duration-75"
                  referrerPolicy="no-referrer"
                />
                <span className="absolute bottom-2 left-2 bg-slate-955/95 text-[9px] font-mono text-white px-2 py-0.5 rounded-none border border-slate-700 font-bold">
                  {proj.type}
                </span>
              </div>

              {/* Narratives */}
              <div className="md:col-span-8 space-y-3 flex flex-col justify-between">
                <div>
                  <h4 className="text-sm font-bold text-slate-950 tracking-tight font-serif">{proj.title}</h4>
                  <div className="flex flex-wrap gap-2 text-[9px] font-mono text-slate-500 mt-1.5 font-bold">
                    <span className="bg-slate-50 px-1.5 py-0.5 rounded-none border border-slate-300">{proj.stats}</span>
                    <span className="bg-emerald-50 text-emerald-800 px-1.5 py-0.5 rounded-none border border-emerald-250">{proj.delivered}</span>
                  </div>
                  <p className="text-[11.5px] text-slate-705 font-normal mt-2.5 leading-relaxed font-serif">
                    {proj.description}
                  </p>
                </div>

                <div className="pt-2 border-t border-slate-205 text-[10.5px] text-blue-900 leading-normal font-bold">
                  📌 <strong>Underwriting Alignment:</strong> {proj.riskAss}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-slate-200 flex items-center justify-between text-[11px] text-slate-500 font-mono font-bold">
            <span>Sponsor Track-Record Verification complete.</span>
            <span className="flex items-center text-blue-800 font-bold cursor-pointer hover:underline" onClick={() => setActiveProject((prev) => (prev + 1) % 3)}>
              Next case-study <ArrowRight className="h-3.5 w-3.5 ml-1" />
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
