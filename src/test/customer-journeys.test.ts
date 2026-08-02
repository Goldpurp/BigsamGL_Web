import { afterEach, describe, expect, it, vi } from 'vitest';
import { fetchPublicTracking } from '../lib/public-tracking';
import { fetchCustomerPortal, loginCustomer, logoutCustomer } from '../lib/customer-api';

const jsonResponse = (payload: unknown, status = 200) => new Response(
  JSON.stringify(payload),
  { status, headers:{ 'Content-Type':'application/json' } },
);

afterEach(async () => {
  vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status:204 }));
  await logoutCustomer();
  vi.restoreAllMocks();
});

describe('customer website journeys', () => {
  it('shows the customer-safe invoice tracking timeline', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse({
      trackingNumber:'BGL1003INV',
      description:'Air cargo',
      origin:'Manchester Hub',
      destinationCountry:'Nigeria',
      customerFacingStatus:'InTransit',
      publicMilestoneDetails:'Cargo departed the United Kingdom hub.',
      lastUpdated:'2026-08-01T09:00:00Z',
      currentLocation:'London Heathrow',
      estimatedDeliveryAt:'2026-08-06T12:00:00Z',
      progressPercent:55,
      hasException:false,
      deliveryMethod:'AddressDelivery',
      transportMode:'Air',
      carrierName:'BiGSAM Air Service',
      transportReference:'020-12345675',
      milestones:[{
        occurredAt:'2026-08-01T09:00:00Z', status:'InTransit', eventType:'Departure',
        title:'Departed hub', description:'Cargo departed the United Kingdom hub.',
        location:'London Heathrow', source:'BiGSAM', isException:false, isCorrected:false,
      }],
    }));

    const shipment = await fetchPublicTracking(' bgl1003inv ');

    expect(fetchMock.mock.calls[0][0]).toContain('/api/public/tracking/invoice/BGL1003INV');
    expect(shipment).toMatchObject({
      id:'BGL1003INV', status:'In Transit', currentLocation:'London Heathrow',
      destination:'Nigeria', transitProgress:55, deliveryMethod:'AddressDelivery',
    });
    expect(shipment?.timeline).toHaveLength(1);
  });

  it('returns a clear no-result state for an unknown tracking reference', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(new Response(null, { status:404 }));
    await expect(fetchPublicTracking('BGL9999INV')).resolves.toBeNull();
  });

  it('loads linked shipments and payment balances only after customer login', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')
      .mockResolvedValueOnce(jsonResponse({
        accessToken:'customer-access-token', accessTokenExpiresAt:'2026-08-01T12:00:00Z',
        user:{ id:'user-1', fullName:'Amina Bello', email:'amina@example.com',
          role:'Customer', customerId:'customer-1', emailVerified:true, mustChangePassword:false },
      }))
      .mockResolvedValueOnce(jsonResponse({
        customer:{ id:'customer-1', fullName:'Amina Bello', email:'amina@example.com',
          walletBalance:0, walletCurrency:'GBP', countryCode:'GB', phone:'+447700900000',
          isBusiness:false, createdAt:'2026-08-01T08:00:00Z', accountType:'Individual' },
        activeShipments:1, deliveredShipments:0,
        recentShipments:[{ id:'shipment-1', trackingNumber:'BGL1003INV', invoiceNumber:'BGL1003INV',
          markerCode:'', description:'2 boxes', status:'InTransit', billableWeightKg:24,
          outstandingShippingCost:90, currency:'GBP', createdAt:'2026-08-01T08:30:00Z',
          method:'Air', origin:'United Kingdom', destination:'Nigeria',
          handoverMethod:'AddressDelivery', pieceCount:2 }],
      }));

    await loginCustomer('amina@example.com', 'A-valid-password-123!');
    const portal = await fetchCustomerPortal();

    expect(portal.recentShipments[0]).toMatchObject({
      invoiceNumber:'BGL1003INV', outstandingShippingCost:90, pieceCount:2,
    });
    const portalRequest = fetchMock.mock.calls[1][1] as RequestInit;
    expect(new Headers(portalRequest.headers).get('Authorization')).toBe('Bearer customer-access-token');
  });

  it('prevents a staff session from opening the customer portal', async () => {
    vi.spyOn(globalThis, 'fetch').mockResolvedValue(jsonResponse({
      accessToken:'staff-token', accessTokenExpiresAt:'2026-08-01T12:00:00Z',
      user:{ id:'staff-1', fullName:'Admin', email:'admin@bigsamgl.com',
        role:'SuperAdmin', emailVerified:true, mustChangePassword:false },
    }));
    await expect(loginCustomer('admin@bigsamgl.com', 'Bigsam123!'))
      .rejects.toThrow('customer accounts only');
  });
});
