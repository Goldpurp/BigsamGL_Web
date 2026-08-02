export type PageId = 'home' | 'services' | 'capabilities' | 'tracking' | 'support' | 'about' | 'dashboard' | 'rates' | 'news';
export type ThemeMode = 'dark' | 'light';

export interface TrackingNode {
  date: string;
  time: string;
  title: string;
  description: string;
  location?: string;
  estimatedDeliveryAt?: string | null;
  isException?: boolean;
  isCorrected?: boolean;
  completed: boolean;
  current?: boolean;
}

export interface ShipmentDetails {
  id: string;
  origin: string;
  destination: string;
  status: 'Pre-Transit' | 'In Transit' | 'Delivered' | 'On Hold';
  statusDescription: string;
  transitProgress: number;
  carrierName: string;
  carrierType: 'Maritime' | 'Aviation' | 'Land';
  vesselPlaneId: string;
  currentLocation?: string;
  estimatedDeliveryAt?: string | null;
  deliveryMethod?: string;
  hasException?: boolean;
  issueCode?: string | null;
  speed: string;
  efficiency: string;
  tempCelsius: number;
  humidityPercent: number;
  tiltAngle: string;
  timeline: TrackingNode[];
  routeReliability: { month: string; percentage: number }[];
  coordinates: { x: number; y: number }[];
}

export interface LeadershipMember {
  name: string;
  role: string;
  bio: string;
  avatarSeed: string;
  strengths: string[];
}
