import { apiBaseUrl, apiSignal, appEnvironment } from './api-environment';

export type ShippingServiceMethod = 'Air' | 'Sea' | 'Other';
export type ShippingPriceKind = 'Fixed' | 'From' | 'Range' | 'CustomQuote';

export interface PublicShippingPrice {
  id: string;
  code: string;
  name: string;
  category: string;
  group: string;
  description: string;
  unit: string;
  priceKind: ShippingPriceKind;
  price?: number | null;
  upperPrice?: number | null;
  minimumQuantity?: number | null;
  maximumQuantity?: number | null;
  handlingFee?: number | null;
  documentationFee?: number | null;
  minimumCharge?: number | null;
  displayOrder: number;
}

export interface PublicShippingService {
  serviceCode: string;
  originHubId: string;
  originHubCode: string;
  originHubName: string;
  originCountryCode: string;
  serviceArea: string;
  destinationZone: string;
  destinationCountryCodes: string[];
  method: ShippingServiceMethod;
  currency: string;
  dispatchSchedule?: string | null;
  estimatedDelivery?: string | null;
  prices: PublicShippingPrice[];
}

export interface ShippingEstimate {
  serviceCode: string;
  currency: string;
  actualWeightKg: number;
  volumetricWeightKg?: number | null;
  volumeCbm?: number | null;
  billableQuantity: number;
  billableUnit: string;
  handlingFee: number;
  documentationFee: number;
  estimatedTotal: number;
  lines: Array<{
    code: string;
    description: string;
    quantity: number;
    unit: string;
    unitPrice: number;
    amount: number;
  }>;
  notice: string;
}

const request = async <T>(path: string, init?: RequestInit): Promise<T> => {
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    signal: apiSignal(init?.signal),
    headers: {
      Accept: 'application/json',
      'Content-Type': 'application/json',
      'X-BiGSAM-App-Environment': appEnvironment,
      ...init?.headers,
    },
  });
  if (!response.ok) {
    try {
      const problem = await response.json() as { detail?: string; title?: string };
      throw new Error(problem.detail || problem.title || 'The service price could not be loaded.');
    } catch (error) {
      if (error instanceof Error && error.message !== 'The service price could not be loaded.') throw error;
      throw new Error('The service price could not be loaded.');
    }
  }
  return response.json() as Promise<T>;
};

export const fetchPublicShippingServices = (signal?: AbortSignal) =>
  request<PublicShippingService[]>('/api/public/shipping-services', { signal });

export const estimatePublicShippingService = (
  serviceCode: string,
  actualWeightKg: number,
  lengthCm: number | null,
  widthCm: number | null,
  heightCm: number | null,
  selections: Array<{ code: string; quantity: number }>,
) => request<ShippingEstimate>('/api/public/shipping-services/estimate', {
  method: 'POST',
  body: JSON.stringify({
    serviceCode,
    actualWeightKg,
    lengthCm,
    widthCm,
    heightCm,
    selections,
  }),
});
