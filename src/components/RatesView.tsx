import {
  ArrowRight,
  Box,
  Calculator,
  CalendarDays,
  Clock3,
  PackageSearch,
  Plane,
  Search,
  Ship,
  Warehouse,
} from 'lucide-react';
import React, { useEffect, useMemo, useState } from 'react';
import servicesHero from '../assets/images/container_storage.jpg';
import {
  estimatePublicShippingService,
  fetchPublicShippingServices,
  PublicShippingPrice,
  PublicShippingService,
  ShippingEstimate,
} from '../lib/public-services';
import { PageId } from '../types';

interface RatesViewProps {
  onPageChange: (page: PageId) => void;
}

const currency = (amount: number, code: string) =>
  new Intl.NumberFormat('en-GB', {
    style: 'currency',
    currency: code,
    maximumFractionDigits: code === 'NGN' ? 0 : 2,
  }).format(amount);

const quantityBand = (price: PublicShippingPrice) => {
  if (price.minimumQuantity == null && price.maximumQuantity == null) return '';
  if (price.maximumQuantity == null) return `${price.minimumQuantity ?? 0}+ ${price.unit}`;
  return `${price.minimumQuantity ?? 0}–${price.maximumQuantity} ${price.unit}`;
};

const priceText = (price: PublicShippingPrice, code: string) => {
  if (price.priceKind === 'CustomQuote' || price.price == null) return 'Ask for a quote';
  const value = currency(price.price, code);
  if (price.priceKind === 'From') return `From ${value}`;
  if (price.priceKind === 'Range' && price.upperPrice != null) {
    return `${value} – ${currency(price.upperPrice, code)}`;
  }
  return price.unit === 'shipment' || price.unit === 'service'
    ? value
    : `${value} / ${price.unit}`;
};

const serviceIcon = (method: PublicShippingService['method']) =>
  method === 'Sea' ? Ship : method === 'Air' ? Plane : Box;

export const RatesView: React.FC<RatesViewProps> = ({ onPageChange }) => {
  const [services, setServices] = useState<PublicShippingService[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState('');
  const [origin, setOrigin] = useState('');
  const [selectedCode, setSelectedCode] = useState('');
  const [search, setSearch] = useState('');
  const [actualWeight, setActualWeight] = useState('10');
  const [length, setLength] = useState('');
  const [width, setWidth] = useState('');
  const [height, setHeight] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>({});
  const [estimate, setEstimate] = useState<ShippingEstimate | null>(null);
  const [estimateError, setEstimateError] = useState('');
  const [estimating, setEstimating] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    fetchPublicShippingServices(controller.signal)
      .then((result) => {
        setServices(result);
        const firstOrigin = result[0]?.originHubCode ?? '';
        setOrigin(firstOrigin);
        setSelectedCode(result.find((item) => item.originHubCode === firstOrigin)?.serviceCode ?? '');
      })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) {
          setLoadError(error instanceof Error ? error.message : 'Shipping prices are temporarily unavailable.');
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, []);

  const hubs = useMemo(() => Array.from(new Map(
    services.map((service) => [service.originHubCode, {
      code: service.originHubCode,
      name: service.originHubName,
      country: service.originCountryCode,
    }]),
  ).values()), [services]);

  const visibleServices = useMemo(() => {
    const query = search.trim().toLowerCase();
    return services.filter((service) =>
      service.originHubCode === origin &&
      (!query || `${service.serviceArea} ${service.destinationZone} ${service.method}`
        .toLowerCase().includes(query)));
  }, [origin, search, services]);

  const selected = services.find((service) => service.serviceCode === selectedCode) ??
    visibleServices[0] ?? null;
  const extras = selected?.prices.filter((price) => price.group.toLowerCase() !== 'base rate') ?? [];

  const chooseOrigin = (code: string) => {
    setOrigin(code);
    const first = services.find((service) => service.originHubCode === code);
    setSelectedCode(first?.serviceCode ?? '');
    setEstimate(null);
    setQuantities({});
  };

  const calculate = async () => {
    if (!selected) return;
    setEstimating(true);
    setEstimateError('');
    try {
      const result = await estimatePublicShippingService(
        selected.serviceCode,
        Number(actualWeight) || 0,
        Number(length) > 0 ? Number(length) : null,
        Number(width) > 0 ? Number(width) : null,
        Number(height) > 0 ? Number(height) : null,
        Object.entries(quantities)
          .filter(([, value]) => value > 0)
          .map(([code, value]) => ({ code, quantity: value })),
      );
      setEstimate(result);
    } catch (error) {
      setEstimate(null);
      setEstimateError(error instanceof Error ? error.message : 'The estimate could not be calculated.');
    } finally {
      setEstimating(false);
    }
  };

  return (
    <main className="min-h-screen bg-bg-app text-text-primary">
      <header className="media-frame relative flex min-h-[360px] items-end overflow-hidden px-4 pb-12 sm:px-8 lg:px-16">
        <img src={servicesHero} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/15" />
        <div className="relative mx-auto w-full max-w-7xl text-white">
          <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-white/75">Live service catalogue</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold sm:text-6xl">Prices managed by our cargo team</h1>
          <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">
            Select the BiGSAM hub your goods are leaving from. Every service, schedule and price below comes directly from our operations system.
          </p>
        </div>
      </header>

      <section className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {loading && (
          <div className="surface-card grid min-h-64 place-items-center p-8 text-text-secondary" role="status">
            Loading current cargo services…
          </div>
        )}

        {!loading && loadError && (
          <div className="surface-card p-8 text-center">
            <PackageSearch className="mx-auto h-8 w-8 text-text-secondary" />
            <h2 className="mt-4 font-display text-2xl font-bold">Current prices are temporarily unavailable</h2>
            <p className="mt-2 text-text-secondary">{loadError}</p>
            <button type="button" className="button-primary mt-6" onClick={() => onPageChange('support')}>Contact our team</button>
          </div>
        )}

        {!loading && !loadError && (
          <>
            <div className="surface-card p-4 sm:p-6">
              <p className="section-label">Goods are leaving from</p>
              <div className="mt-4 flex flex-wrap gap-3">
                {hubs.map((hub) => (
                  <button
                    key={hub.code}
                    type="button"
                    onClick={() => chooseOrigin(hub.code)}
                    className={origin === hub.code ? 'button-primary' : 'button-secondary'}
                  >
                    <Warehouse className="h-4 w-4" />
                    {hub.name}
                  </button>
                ))}
              </div>
              <div className="field-shell mt-5 max-w-xl">
                <Search className="h-4 w-4 text-text-tertiary" />
                <input
                  className="field-input"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search a destination or service"
                  aria-label="Search cargo services"
                />
              </div>
            </div>

            <div className="mt-8 grid gap-4 lg:grid-cols-3">
              {visibleServices.map((service) => {
                const Icon = serviceIcon(service.method);
                const active = selected?.serviceCode === service.serviceCode;
                return (
                  <button
                    type="button"
                    key={service.serviceCode}
                    onClick={() => {
                      setSelectedCode(service.serviceCode);
                      setEstimate(null);
                      setQuantities({});
                    }}
                    className={`motion-card rounded-3xl border p-6 text-left ${
                      active ? 'border-btn-primary bg-bg-surface' : 'border-border-subtle bg-bg-surface hover:border-border-layout'
                    }`}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-bg-surface-muted">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full border border-border-subtle px-3 py-1 text-xs font-semibold">{service.method}</span>
                    </div>
                    <h2 className="mt-5 font-display text-xl font-bold">{service.serviceArea}</h2>
                    <p className="mt-2 text-sm text-text-secondary">{service.destinationZone}</p>
                    <div className="mt-5 space-y-2 border-t border-border-subtle pt-4 text-sm text-text-secondary">
                      <p className="flex gap-2"><CalendarDays className="h-4 w-4 shrink-0" />{service.dispatchSchedule || 'Dispatch confirmed by the hub'}</p>
                      <p className="flex gap-2"><Clock3 className="h-4 w-4 shrink-0" />{service.estimatedDelivery || 'Delivery estimate on confirmation'}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {visibleServices.length === 0 && (
              <div className="surface-card mt-8 p-10 text-center text-text-secondary">
                No published service matches this search.
              </div>
            )}

            {selected && (
              <div className="mt-10 grid gap-8 xl:grid-cols-[1.35fr_0.65fr]">
                <section className="surface-card overflow-hidden">
                  <div className="border-b border-border-subtle p-6 sm:p-8">
                    <p className="section-label">{selected.serviceCode}</p>
                    <h2 className="mt-2 font-display text-2xl font-bold">{selected.serviceArea}</h2>
                    <p className="mt-2 text-text-secondary">Current published prices in {selected.currency}.</p>
                  </div>
                  <div className="divide-y divide-border-subtle">
                    {selected.prices.map((price) => (
                      <article key={price.id} className="grid gap-3 p-5 sm:grid-cols-[1fr_auto] sm:items-center sm:p-6">
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wide text-text-tertiary">{price.category} · {price.group}</p>
                          <h3 className="mt-1 font-semibold text-text-primary">{price.name}</h3>
                          <p className="mt-1 text-sm text-text-secondary">{price.description}</p>
                          {quantityBand(price) && <p className="mt-2 text-xs font-semibold text-text-secondary">{quantityBand(price)}</p>}
                        </div>
                        <p className="font-display text-lg font-bold text-text-primary">{priceText(price, selected.currency)}</p>
                      </article>
                    ))}
                  </div>
                </section>

                <aside className="surface-card h-fit p-6 sm:p-8 xl:sticky xl:top-24">
                  <div className="flex items-center gap-3">
                    <Calculator className="h-5 w-5" />
                    <h2 className="font-display text-xl font-bold">Price estimate</h2>
                  </div>
                  <p className="mt-2 text-sm text-text-secondary">The backend applies the correct published band, minimum weight and fees.</p>

                  <div className="mt-6 space-y-4">
                    <div>
                      <label className="field-label" htmlFor="rate-weight">Actual weight (kg)</label>
                      <input id="rate-weight" className="field-input" type="number" min="0" step="0.1" value={actualWeight} onChange={(event) => setActualWeight(event.target.value)} />
                    </div>
                    <div>
                      <p className="field-label">Dimensions in centimetres</p>
                      <div className="grid grid-cols-3 gap-2">
                        <input className="field-input" type="number" min="0" placeholder="Length" value={length} onChange={(event) => setLength(event.target.value)} aria-label="Length in centimetres" />
                        <input className="field-input" type="number" min="0" placeholder="Width" value={width} onChange={(event) => setWidth(event.target.value)} aria-label="Width in centimetres" />
                        <input className="field-input" type="number" min="0" placeholder="Height" value={height} onChange={(event) => setHeight(event.target.value)} aria-label="Height in centimetres" />
                      </div>
                    </div>
                    {extras.length > 0 && (
                      <div>
                        <p className="field-label">Boxes, items or extra handling</p>
                        <div className="max-h-72 space-y-2 overflow-y-auto pr-1">
                          {extras.map((price) => (
                            <label key={price.id} className="flex items-center justify-between gap-3 rounded-xl border border-border-subtle p-3">
                              <span className="text-sm">{price.name}</span>
                              <input
                                className="w-20 rounded-lg border border-border-layout bg-transparent px-2 py-1 text-right"
                                type="number"
                                min="0"
                                step="1"
                                value={quantities[price.code] ?? 0}
                                onChange={(event) => setQuantities((current) => ({
                                  ...current,
                                  [price.code]: Math.max(0, Number(event.target.value) || 0),
                                }))}
                                aria-label={`${price.name} quantity`}
                              />
                            </label>
                          ))}
                        </div>
                      </div>
                    )}
                    <button type="button" className="button-primary w-full" onClick={calculate} disabled={estimating}>
                      {estimating ? 'Calculating…' : 'Calculate current price'} <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>

                  {estimateError && <p role="alert" className="form-error mt-4 rounded-xl border p-3 text-sm">{estimateError}</p>}
                  {estimate && (
                    <div className="mt-6 rounded-2xl border border-border-layout bg-bg-surface-muted p-5">
                      <p className="text-sm text-text-secondary">Estimated total</p>
                      <p className="mt-1 font-display text-3xl font-extrabold">{currency(estimate.estimatedTotal, estimate.currency)}</p>
                      <div className="mt-4 space-y-2 border-t border-border-subtle pt-4 text-sm">
                        {estimate.lines.map((line) => (
                          <p key={line.code} className="flex justify-between gap-3">
                            <span className="text-text-secondary">{line.description}</span>
                            <strong>{currency(line.amount, estimate.currency)}</strong>
                          </p>
                        ))}
                      </div>
                      <p className="mt-4 text-xs leading-5 text-text-tertiary">{estimate.notice}</p>
                    </div>
                  )}
                </aside>
              </div>
            )}
          </>
        )}
      </section>
    </main>
  );
};
