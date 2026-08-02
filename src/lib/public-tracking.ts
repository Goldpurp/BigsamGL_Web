import { ShipmentDetails, TrackingNode } from '../types';
import { apiBaseUrl, apiSignal, appEnvironment } from './api-environment';

interface PublicManifestTrackingEvent {
  title: string;
  description: string;
  place?: string | null;
  occurredAt: string;
  estimatedAt?: string | null;
}

interface PublicManifestTrackingPayload {
  trackingNumber: string;
  manifestNumber: string;
  method: 'Air' | 'Sea';
  origin: string;
  destination: string;
  serviceName: string;
  status: string;
  lastKnownPlace?: string | null;
  estimatedAt?: string | null;
  events: PublicManifestTrackingEvent[];
}

interface PublicCargoMilestone {
  occurredAt: string;
  status: string;
  eventType: string;
  title: string;
  description: string;
  location: string;
  source: string;
  estimatedDeliveryAt?: string | null;
  isException: boolean;
  issueCode?: string | null;
  isCorrected: boolean;
}

interface PublicCargoTrackingPayload {
  trackingNumber: string;
  description: string;
  origin: string;
  destinationCountry: string;
  customerFacingStatus: string;
  publicMilestoneDetails: string;
  lastUpdated: string;
  currentLocation: string;
  estimatedDeliveryAt?: string | null;
  progressPercent: number;
  hasException: boolean;
  issueCode?: string | null;
  deliveryMethod: 'HubPickup' | 'AddressDelivery';
  transportMode?: 'Air' | 'Sea' | 'Road' | 'Courier' | null;
  carrierName: string;
  transportReference?: string | null;
  milestones: PublicCargoMilestone[];
}

const dateParts = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return { date: 'DATE PENDING', time: '' };
  return {
    date: new Intl.DateTimeFormat('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(date).toUpperCase(),
    time: new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'UTC',
    }).format(date),
  };
};

const publicStatus = (value: string): ShipmentDetails['status'] => {
  const status = value.toLowerCase();
  if (status.includes('deliver') || status.includes('collect')) return 'Delivered';
  if (status.includes('hold') || status.includes('delay') || status.includes('issue') ||
      status.includes('cancel')) return 'On Hold';
  if (status.includes('await') || status.includes('ready') || status.includes('logged') ||
      status.includes('received') || status.includes('assigned') || status.includes('pickup') ||
      status.includes('incoming') || status.includes('prepar') || status.includes('new')) {
    return 'Pre-Transit';
  }
  return 'In Transit';
};

const progress = (status: ShipmentDetails['status'], eventCount: number) => {
  if (status === 'Delivered') return 100;
  if (status === 'Pre-Transit') return 10;
  if (status === 'On Hold') return Math.min(75, 30 + eventCount * 10);
  return Math.min(90, 30 + eventCount * 12);
};

const manifestShipment = (payload: PublicManifestTrackingPayload): ShipmentDetails => {
  const chronological = [...payload.events].reverse();
  const timeline: TrackingNode[] = chronological.map((event, index) => {
    const occurred = dateParts(event.occurredAt);
    return {
      date: occurred.date,
      time: occurred.time,
      title: event.title,
      description: event.description,
      location: event.place ?? undefined,
      estimatedDeliveryAt: event.estimatedAt,
      completed: true,
      current: index === chronological.length - 1,
    };
  });
  if (timeline.length === 0) {
    timeline.push({
      date: 'PENDING',
      time: '',
      title: 'Waiting for a confirmed update',
      description: 'BiGSAM staff will publish the next checked shipment movement here.',
      completed: false,
      current: true,
    });
  }
  const latest = payload.events[0];
  const status = publicStatus(payload.status);
  return {
    id: payload.trackingNumber,
    origin: payload.origin,
    destination: payload.destination,
    status,
    statusDescription: latest?.description
      ?? 'Your shipment is connected. The next checked movement will appear here.',
    transitProgress: progress(status, payload.events.length),
    carrierName: payload.serviceName,
    carrierType: payload.method === 'Air' ? 'Aviation' : 'Maritime',
    vesselPlaneId: 'Updates verified by BiGSAM',
    currentLocation: payload.lastKnownPlace ?? payload.origin,
    estimatedDeliveryAt: payload.estimatedAt,
    speed: '',
    efficiency: '',
    tempCelsius: 0,
    humidityPercent: 0,
    tiltAngle: '',
    timeline,
    routeReliability: [],
    coordinates: [],
  };
};

const cargoShipment = (payload: PublicCargoTrackingPayload): ShipmentDetails => {
  const chronological = [...payload.milestones];
  const timeline: TrackingNode[] = chronological.map((event, index) => {
    const occurred = dateParts(event.occurredAt);
    return {
      date: occurred.date,
      time: occurred.time,
      title: event.title,
      description: event.description,
      location: event.location,
      estimatedDeliveryAt: event.estimatedDeliveryAt,
      isException: event.isException,
      isCorrected: event.isCorrected,
      completed: true,
      current: index === chronological.length - 1,
    };
  });
  const status = payload.hasException ? 'On Hold' : publicStatus(payload.customerFacingStatus);
  return {
    id: payload.trackingNumber,
    origin: payload.origin || 'BiGSAM origin hub',
    destination: payload.destinationCountry,
    status,
    statusDescription: payload.publicMilestoneDetails || payload.description,
    transitProgress: Math.max(0, Math.min(100, payload.progressPercent)),
    carrierName: payload.carrierName || 'BiGSAM Global Logistics',
    carrierType: payload.transportMode === 'Air'
      ? 'Aviation'
      : payload.transportMode === 'Sea'
        ? 'Maritime'
        : 'Land',
    vesselPlaneId: payload.transportReference || 'Updates verified by BiGSAM',
    currentLocation: payload.currentLocation,
    estimatedDeliveryAt: payload.estimatedDeliveryAt,
    deliveryMethod: payload.deliveryMethod,
    hasException: payload.hasException,
    issueCode: payload.issueCode,
    speed: '',
    efficiency: '',
    tempCelsius: 0,
    humidityPercent: 0,
    tiltAngle: '',
    timeline,
    routeReliability: [],
    coordinates: [],
  };
};

export async function fetchPublicTracking(code: string, signal?: AbortSignal) {
  const normalized = code.trim().toUpperCase();
  const isInvoice = /^BGL\d+INV$/.test(normalized);
  const isPublicToken = /^[A-F0-9]{32,128}$/.test(normalized);
  const path = isInvoice
    ? `/api/public/tracking/invoice/${encodeURIComponent(normalized)}`
    : isPublicToken
      ? `/api/public/tracking/${encodeURIComponent(normalized.toLowerCase())}`
      : `/api/tracking/${encodeURIComponent(normalized)}`;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    method: 'GET',
    headers: {
      Accept: 'application/json',
      'X-BiGSAM-App-Environment': appEnvironment,
    },
    signal: apiSignal(signal),
  });
  if (response.status === 404) return null;
  if (!response.ok) throw new Error('Tracking is temporarily unavailable.');
  const payload = await response.json() as PublicManifestTrackingPayload | PublicCargoTrackingPayload;
  return 'events' in payload ? manifestShipment(payload) : cargoShipment(payload);
}
