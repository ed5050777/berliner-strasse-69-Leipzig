export interface FinancialTerm {
  label: string;
  value: string;
  exactCode: string; // The specific underwriting parameter
  category: 'Facility' | 'Economics' | 'Leverage' | 'Structure';
  note?: string;
}

export interface LocationDemandDriver {
  name: string;
  distance: string;
  type: 'immediate' | 'short-commute' | 'wider-catchment';
  category: 'Logistics/Industrial' | 'Corporate' | 'Infrastructure' | 'Retail/Leisure';
  description: string;
}

export interface CPItem {
  id: string;
  category: 'Legal' | 'Planning/Valuation' | 'Execution' | 'Asset';
  title: string;
  verified: boolean;
  notes: string;
  gateOrder: number;
}

export interface DDPartner {
  id: string;
  name: string;
  logoText: string;
  role: string;
  scope: string;
  relianceGranted: boolean;
  relianceDetails: string;
}

export type SlideId =
  | 'title'
  | 'exec-summary'
  | 'asset-description'
  | 'location-analysis'
  | 'market-rationale'
  | 'sponsor-profile'
  | 'tenant-structure'
  | 'risk-mitigation'
  | 'due-diligence';

export interface SlideInfo {
  id: SlideId;
  title: string;
  subtitle: string;
}
