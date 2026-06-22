import { FinancialTerm, LocationDemandDriver, CPItem, DDPartner, SlideInfo } from './types';

export const SLIDES: SlideInfo[] = [
  { id: 'title', title: 'Berliner Straße 69', subtitle: 'Heritage Conversion Hotel Finance' },
  { id: 'exec-summary', title: 'Executive Summary', subtitle: 'Transaction Parameters & Key Terms' },
  { id: 'asset-description', title: 'Asset & Underwriting Focus', subtitle: '3-Star Plus Heritage Hotel & Expansion' },
  { id: 'location-analysis', title: 'Location Deep-Dive', subtitle: 'Leipzig Commercial & Automotive Node' },
  { id: 'market-rationale', title: 'Market Underwriting', subtitle: 'Leipzig Hospitality Benchmarks & Recovery' },
  { id: 'sponsor-profile', title: 'Sponsor & Developer', subtitle: 'northgate enterprises group AG (NEG AG)' },
  { id: 'tenant-structure', title: 'Tenant & Lease Covenant', subtitle: 'Swedish Operator long-term commitment' },
  { id: 'risk-mitigation', title: 'Underwriting Checklist', subtitle: 'Regulatory CPs & Gated Milestones' },
  { id: 'due-diligence', title: 'Due Diligence reliance', subtitle: 'Institutional Advisors & Legal Network' },
];

export const FINANCIAL_TERMS: FinancialTerm[] = [
  {
    label: 'Total Facility Amount',
    value: '€14,500,000',
    exactCode: '€14.5m Limit',
    category: 'Facility',
    note: 'Consisting of Tranche A and Tranche B Capex financing.'
  },
  {
    label: 'Facility A (Refinancing)',
    value: '< €4,300,000',
    exactCode: 'Refinance ceiling',
    category: 'Facility',
    note: 'Initial drawdown to clear existing obligations.'
  },
  {
    label: 'Facility B (Capex)',
    value: '< €10,200,000',
    exactCode: 'Capex tranche',
    category: 'Facility',
    note: 'Gated drawdown matching developmental milestones.'
  },
  {
    label: 'Term Structure',
    value: '24 Months',
    exactCode: '24m + 6m Ext.',
    category: 'Facility',
    note: 'Plus one 6-month extension option subject to standard covenants.'
  },
  {
    label: 'Underwriting Coupon',
    value: '> 12.00% p.a.',
    exactCode: '12.0%+ blended interest',
    category: 'Economics',
    note: 'Computed on drawn balances, paid quarterly.'
  },
  {
    label: 'Pricing Margin',
    value: '10.00% margin over 3M-Euribor',
    exactCode: 'Euribor + 10.0%',
    category: 'Economics',
    note: 'Subject to a strict 2.25% Euribor floor.'
  },
  {
    label: 'Euribor Floor',
    value: '2.25%',
    exactCode: '2.25% Floor',
    category: 'Economics',
    note: 'Guarantees minimum yield in low-interest environments.'
  },
  {
    label: 'Usable Area (NIA)',
    value: '10,404 sqm',
    exactCode: '10,404 m² NIA',
    category: 'Leverage',
    note: '8,700 sqm existing masonry building + 1,704 sqm modern modular extension.'
  },
  {
    label: 'Gross Development Cost (GDC)',
    value: '€20,500,000',
    exactCode: '€20.5m Total cost',
    category: 'Leverage',
    note: 'Costs to date: €6.8m. Estimated remaining development costs: €13.7m.'
  },
  {
    label: 'Gross Development Value (GDV)',
    value: '€28,000,000',
    exactCode: '€28.0m pre-incentive',
    category: 'Leverage',
    note: '€26.5m post-incentive valuation by Independent Valuer.'
  },
  {
    label: 'Loan-To-Cost (LTC)',
    value: '< 70.1%',
    exactCode: 'LTC < 70.1%',
    category: 'Leverage',
    note: 'Sponsor equity contribution of €6.0m (29.9% of budget).'
  },
  {
    label: 'Loan-To-GDV (LTGDV)',
    value: '< 68.4%',
    exactCode: 'Post-incentive LTGDV',
    category: 'Leverage',
    note: 'Calculated against post-incentive valuation of €26.5m.'
  },
  {
    label: 'Security Package',
    value: 'Enforceable 1st-ranking Land Charge',
    exactCode: 'First-ranking mortgage',
    category: 'Structure',
    note: 'Full corporate share + operational account pledge, and personal guarantee.'
  },
];

export const DEMAND_DRIVERS: LocationDemandDriver[] = [
  {
    name: 'Neue Messe / Congress Center Leipzig',
    distance: '500m',
    type: 'immediate',
    category: 'Infrastructure',
    description: 'Major international convention center generating high corporate weekday hotel demand for trade fairs.'
  },
  {
    name: 'Logistics Clusters (Amazon, Momox, Aramark, DP World)',
    distance: '500m',
    type: 'immediate',
    category: 'Logistics/Industrial',
    description: 'Immediate logistics base driving contractor, business traveler, and delivery partner accommodation.'
  },
  {
    name: 'Sachsenpark',
    distance: '800m',
    type: 'immediate',
    category: 'Retail/Leisure',
    description: 'Substantial regional sub-center with robust commercial enterprise presence and F&B amenities.'
  },
  {
    name: 'A14 Autobahn (Leipzig-Mitte)',
    distance: '1.0km',
    type: 'short-commute',
    category: 'Infrastructure',
    description: 'Major arterial highway connecting Dresden, Magdeburg, and Halle, providing instant accessibility.'
  },
  {
    name: 'BMW manufacturing Leipzig',
    distance: '3.7km',
    type: 'short-commute',
    category: 'Logistics/Industrial',
    description: 'High-volume production facility with extensive supplier, contractor, and engineering team stays.'
  },
  {
    name: 'Leipzig city centre (Hauptbahnhof)',
    distance: '8.3km',
    type: 'wider-catchment',
    category: 'Corporate',
    description: 'Provides secondary cultural accessibility while keeping the asset specialized as a commercial hub.'
  },
  {
    name: 'Porsche Leipzig Assembly',
    distance: '10.9km',
    type: 'wider-catchment',
    category: 'Logistics/Industrial',
    description: 'Automotive industrial base. Significant B2B demand source for suppliers and international trainees.'
  },
  {
    name: 'Leipzig/Halle Airport (LEJ)',
    distance: '15.3km',
    type: 'wider-catchment',
    category: 'Infrastructure',
    description: 'Germany\'s 2nd largest freight airport, operating 24/7. Core cargo and logistics hub.'
  },
];

export const CONDITIONS_PRECEDENT: CPItem[] = [
  {
    id: 'cp-01',
    category: 'Legal',
    title: 'KYC & AML clearance',
    verified: true,
    notes: 'In-depth KYC and anti-money laundering review finalized for bidding entity and ultimate beneficial owners.',
    gateOrder: 1
  },
  {
    id: 'cp-02',
    category: 'Legal',
    title: 'Clean borrower structure verification',
    verified: true,
    notes: 'Corporate organizational charts reviewed. Clean, single-purpose German GmbH setup established.',
    gateOrder: 1
  },
  {
    id: 'cp-03',
    category: 'Legal',
    title: 'Independent Title Review',
    verified: true,
    notes: 'Ground register (Grundbuch) check completed showing clear ownership and no hostile encumbrances.',
    gateOrder: 1
  },
  {
    id: 'cp-04',
    category: 'Planning/Valuation',
    title: 'Full Building & Planning Permits',
    verified: true,
    notes: 'Red-certified building permits for both heritage conversion and modular extension approved and active.',
    gateOrder: 2
  },
  {
    id: 'cp-05',
    category: 'Planning/Valuation',
    title: 'Sponsor Minimum Valuation Verification',
    verified: true,
    notes: 'Third-party valuation confirmed actual As-Is structure >€7.2m, with targeted Terminal GDV >€29.0m.',
    gateOrder: 2
  },
  {
    id: 'cp-06',
    category: 'Execution',
    title: 'Signed Ligula lease & €2.3m bank guarantee',
    verified: true,
    notes: 'Lease fully executed, backed by a €2.3m cash-guarantee escrow account matching credit parameters.',
    gateOrder: 3
  },
  {
    id: 'cp-07',
    category: 'Execution',
    title: 'Approval of Modular Logistics & Construction Plan',
    verified: false,
    notes: 'Lender Technical DD verifying modular staging, crane logistics, and municipal street permits is in progress.',
    gateOrder: 3
  },
  {
    id: 'cp-08',
    category: 'Execution',
    title: 'Contractor DD and solvency confirmation',
    verified: false,
    notes: 'Verification of key general contractor financials and construction-phase bonds.',
    gateOrder: 4
  },
  {
    id: 'cp-09',
    category: 'Execution',
    title: 'Collateral warranties & Insurances',
    verified: false,
    notes: 'Draft CAR (Contractor All Risks) and structural third-party guarantees ready, final certificates pending.',
    gateOrder: 4
  },
  {
    id: 'cp-10',
    category: 'Asset',
    title: 'Independent Fund Monitor Appointment',
    verified: false,
    notes: 'Fund monitoring engineering firm selected, finalized appointment contract required prior to Phase B draw.',
    gateOrder: 4
  },
];

export const DD_PARTNERS: DDPartner[] = [
  {
    id: 'dd-01',
    name: 'Willkie Farr & Gallagher LLP',
    logoText: 'WILLKIE',
    role: 'Lender\'s Lead Legal Counsel',
    scope: 'Handles deep lender-side underwriting legal security, facility agreement modeling, and security pack execution.',
    relianceGranted: true,
    relianceDetails: 'Full reliance granted to Lending Syndicate on legal validity under German property and luxury hotel framework.'
  },
  {
    id: 'dd-02',
    name: 'BNP Paribas Real Estate',
    logoText: 'BNP PARIBAS',
    role: 'Buyer and Valuation Advisor',
    scope: 'Conducted red-flag zoning, independent asset appraisal, and commercial feasibility reviews.',
    relianceGranted: true,
    relianceDetails: 'Granted direct reliance on the As-Is (€7.2m) and GDV evaluation (€26.5m post-incentive / €28m pre-incentive).'
  },
  {
    id: 'dd-03',
    name: 'Lender\'s Technical DD & Project Monitor',
    logoText: 'LTDD MONITOR',
    role: 'Technical Risk Gater',
    scope: 'Reviews structural integrity of listed industrial masonry, modular factory fabrication pipelines, and site draw certifications.',
    relianceGranted: false,
    relianceDetails: 'Ongoing oversight. Final certification is required prior to individual construction draws.'
  },
  {
    id: 'dd-04',
    name: 'Seller\'s Legal & Title Notary',
    logoText: 'NOTARY LEGAL',
    role: 'Transaction Enabler',
    scope: 'Drafted Red Flag report elements, borrower fact book, and manages primary property registration.',
    relianceGranted: true,
    relianceDetails: 'Title status and land registry prioritizations backed by state notary civil guarantees.'
  },
];
