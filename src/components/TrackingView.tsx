import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Circle,
  Clock3,
  Copy,
  Headphones,
  MapPin,
  Package,
  PackageCheck,
  Plane,
  RefreshCw,
  Search,
  Ship,
  Truck,
} from 'lucide-react';
import { fetchPublicTracking } from '../lib/public-tracking';
import { PageId, ShipmentDetails } from '../types';

interface TrackingViewProps {
  onPageChange: (page: PageId) => void;
  searchedShipmentId: string | null;
  isLoggedIn?: boolean;
  savedShipments?: string[];
  onSaveShipment?: (id: string) => void;
  onRemoveShipment?: (id: string) => void;
}

const cleanTrackingCode = (value: string) => value.toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);

const statusLabel = (status: ShipmentDetails['status']) => {
  if (status === 'Pre-Transit') return 'Getting ready';
  if (status === 'In Transit') return 'On the way';
  if (status === 'On Hold') return 'Needs attention';
  return 'Delivered';
};

const statusClass = (status: ShipmentDetails['status']) => {
  if (status === 'Delivered') return 'status-success';
  if (status === 'On Hold') return 'status-warning';
  return 'status-neutral';
};

const readableDate = (value?: string | null) => {
  if (!value) return 'Not confirmed yet';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return 'Not confirmed yet';
  return new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
};

export const TrackingView: React.FC<TrackingViewProps> = ({
  onPageChange,
  searchedShipmentId,
  isLoggedIn = false,
  savedShipments = [],
  onSaveShipment,
  onRemoveShipment,
}) => {
  const [inputQuery, setInputQuery] = useState(searchedShipmentId || '');
  const [errorMessage, setErrorMessage] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [copyState, setCopyState] = useState<'idle' | 'done' | 'error'>('idle');
  const [shipment, setShipment] = useState<ShipmentDetails | null>(null);

  useEffect(() => {
    if (!searchedShipmentId) return;
    const code = cleanTrackingCode(searchedShipmentId);
    setInputQuery(code);
    const controller = new AbortController();
    setIsSearching(true);
    void fetchPublicTracking(code, controller.signal).then((result) => {
      if (!result) {
        setShipment(null);
        setErrorMessage('We could not find that tracking number. Check it and try again.');
        return;
      }
      setShipment(result);
      setErrorMessage('');
    }).catch((error: unknown) => {
      if (error instanceof DOMException && error.name === 'AbortError') return;
      setShipment(null);
      setErrorMessage('Tracking is temporarily unavailable. Please try again shortly.');
    }).finally(() => setIsSearching(false));
    return () => controller.abort();
  }, [searchedShipmentId]);

  const handleTrackSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const code = cleanTrackingCode(inputQuery.trim());
    if (code.length < 3) {
      setErrorMessage('Enter a tracking number.');
      return;
    }
    setErrorMessage('');
    setIsSearching(true);
    try {
      setInputQuery(code);
      const result = await fetchPublicTracking(code);
      if (result) {
        setShipment(result);
        setErrorMessage('');
      } else {
        setShipment(null);
        setErrorMessage('We could not find that tracking number. Check it and try again.');
      }
    } catch {
      setShipment(null);
      setErrorMessage('Tracking is temporarily unavailable. Please try again shortly.');
    } finally {
      setIsSearching(false);
      setCopyState('idle');
    }
  };

  const copyUpdate = async () => {
    if (!shipment) return;
    const text = `${shipment.id}\n${statusLabel(shipment.status)}: ${shipment.statusDescription}\n${shipment.origin} to ${shipment.destination}\nBiGSAM Global Logistics`;
    try {
      await navigator.clipboard.writeText(text);
      setCopyState('done');
    } catch {
      setCopyState('error');
    }
    window.setTimeout(() => setCopyState('idle'), 2200);
  };

  const isSaved = shipment ? savedShipments.includes(shipment.id) : false;
  const CarrierIcon = shipment?.carrierType === 'Aviation' ? Plane : shipment?.carrierType === 'Land' ? Truck : Ship;
  const currentUpdate = shipment?.timeline.find((item) => item.current)
    || shipment?.timeline.filter((item) => item.completed).at(-1)
    || shipment?.timeline[0];

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
      <section className="mx-auto max-w-3xl text-center">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl border border-border-subtle bg-bg-surface">
          <PackageSearchIcon />
        </div>
        <p className="section-label mt-5">Shipment tracking</p>
        <h1 className="page-title mt-3 font-display font-bold text-text-primary">Track your goods</h1>
        <p className="page-lead mx-auto mt-3 text-text-secondary">Enter your tracking number. We will show the latest update.</p>

        <form onSubmit={handleTrackSubmit} className="mx-auto mt-8 max-w-2xl" noValidate>
          <label htmlFor="tracking-number" className="sr-only">Tracking number</label>
          <div className="flex flex-col gap-3 rounded-2xl border border-border-layout bg-bg-surface p-2 shadow-2xl sm:flex-row">
            <div className="flex min-h-12 min-w-0 flex-1 items-center gap-3 px-3">
              <Search className="h-5 w-5 shrink-0 text-text-tertiary" aria-hidden="true" />
              <input
                id="tracking-number"
                type="text"
                value={inputQuery}
                onChange={(event) => {
                  setInputQuery(cleanTrackingCode(event.target.value));
                  setErrorMessage('');
                }}
                placeholder="Example: BGL000123INV"
                autoComplete="off"
                autoCapitalize="characters"
                maxLength={40}
                className="field-input font-mono uppercase"
              />
            </div>
            <button type="submit" disabled={isSearching} className="button-primary min-w-32 disabled:opacity-60">
              {isSearching ? <RefreshCw className="h-4 w-4 animate-spin" aria-hidden="true" /> : <Search className="h-4 w-4" aria-hidden="true" />}
              {isSearching ? 'Checking' : 'Track'}
            </button>
          </div>
          {errorMessage && <p role="alert" className="form-error mt-3 rounded-xl border px-4 py-3 text-sm">{errorMessage}</p>}
        </form>
      </section>

      <AnimatePresence mode="wait" initial={false}>
        {!shipment ? (
          <motion.section key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto mt-12 max-w-4xl">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { number: '1', title: 'Find your number', text: 'Check your receipt or message.' },
                { number: '2', title: 'Enter it above', text: 'Type the full tracking number.' },
                { number: '3', title: 'See the update', text: 'View the journey and next step.' },
              ].map((step) => (
                <div key={step.number} className="motion-card rounded-2xl border border-border-subtle bg-bg-surface p-5 text-left">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-btn-primary text-sm font-bold text-text-on-primary">{step.number}</span>
                  <h2 className="mt-5 font-display text-lg font-bold text-text-primary">{step.title}</h2>
                  <p className="mt-2 text-sm text-text-secondary">{step.text}</p>
                </div>
              ))}
            </div>

          </motion.section>
        ) : (
          <motion.section key={shipment.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }} className="mt-10">
            <section className="surface-card p-5 sm:p-8">
              <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
                <div>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusClass(shipment.status)}`}>{statusLabel(shipment.status)}</span>
                    <span className="font-mono text-sm font-bold text-text-secondary">{shipment.id}</span>
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-bold text-text-primary sm:text-3xl">{shipment.statusDescription}</h2>
                  {currentUpdate && <p className="mt-2 text-sm text-text-secondary">Latest: {currentUpdate.title} · {currentUpdate.date}</p>}
                </div>
                <div className="flex flex-wrap gap-2">
                  {isLoggedIn && onSaveShipment && onRemoveShipment ? (
                    <button type="button" onClick={() => isSaved ? onRemoveShipment(shipment.id) : onSaveShipment(shipment.id)} className="button-secondary">
                      {isSaved ? <Check className="h-4 w-4" aria-hidden="true" /> : <PackageCheck className="h-4 w-4" aria-hidden="true" />}
                      {isSaved ? 'Saved' : 'Save'}
                    </button>
                  ) : (
                    <button type="button" onClick={() => onPageChange('dashboard')} className="button-secondary">Log in to save</button>
                  )}
                  <button type="button" onClick={copyUpdate} className="button-secondary">
                    {copyState === 'done' ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                    {copyState === 'done' ? 'Copied' : copyState === 'error' ? 'Try again' : 'Copy update'}
                  </button>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-border-subtle bg-bg-surface-muted p-5 sm:p-6">
                <div className="grid grid-cols-[1fr_auto_1fr] items-start gap-4">
                  <div>
                    <div className="flex items-center gap-2 text-text-secondary"><MapPin className="h-4 w-4" aria-hidden="true" /><span className="text-xs font-semibold">From</span></div>
                    <p className="mt-2 text-sm font-bold text-text-primary sm:text-base">{shipment.origin}</p>
                  </div>
                  <div className="grid h-10 w-10 place-items-center rounded-full border border-border-layout bg-bg-surface"><CarrierIcon className="h-5 w-5 text-text-primary" aria-hidden="true" /></div>
                  <div className="text-right">
                    <div className="flex items-center justify-end gap-2 text-text-secondary"><span className="text-xs font-semibold">To</span><MapPin className="h-4 w-4" aria-hidden="true" /></div>
                    <p className="mt-2 text-sm font-bold text-text-primary sm:text-base">{shipment.destination}</p>
                  </div>
                </div>
                <div className="mt-7">
                  <div className="mb-2 flex items-center justify-between text-xs text-text-secondary"><span>Journey</span><span>{shipment.transitProgress}%</span></div>
                  <div className="h-2 overflow-hidden rounded-full bg-bg-app"><motion.div initial={{ width: 0 }} animate={{ width: `${shipment.transitProgress}%` }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }} className="h-full rounded-full bg-btn-primary" /></div>
                </div>
                {shipment.currentLocation && (
                  <p className="mt-4 text-sm text-text-secondary">
                    Current location: <strong className="text-text-primary">{shipment.currentLocation}</strong>
                  </p>
                )}
              </div>
              {shipment.hasException && (
                <div className="mt-5 rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-sm text-text-primary" role="status">
                  This shipment needs attention. Contact BiGSAM with tracking number {shipment.id}
                  {shipment.issueCode ? ` and issue code ${shipment.issueCode}` : ''}.
                </div>
              )}
            </section>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
              <section className="rounded-3xl border border-border-subtle bg-bg-surface p-5 sm:p-8">
                <p className="section-label">Shipment journey</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-text-primary">Updates</h2>
                <ol className="mt-7 space-y-0">
                  {shipment.timeline.map((item, index) => {
                    const isLast = index === shipment.timeline.length - 1;
                    return (
                      <li key={`${item.date}-${item.title}`} className="relative grid grid-cols-[2rem_1fr] gap-4 pb-7 last:pb-0">
                        {!isLast && <span className={`absolute left-[0.94rem] top-8 h-[calc(100%-1.25rem)] w-px ${item.completed ? 'bg-text-tertiary' : 'bg-border-layout'}`} />}
                        <span className={`relative z-10 grid h-8 w-8 place-items-center rounded-full border ${item.current ? 'border-btn-primary bg-btn-primary text-text-on-primary' : item.completed ? 'border-border-layout bg-bg-surface-muted text-text-primary' : 'border-border-layout bg-bg-surface-muted text-text-tertiary'}`}>
                          {item.completed ? <CheckCircle2 className="h-4 w-4" aria-hidden="true" /> : <Circle className="h-3 w-3" aria-hidden="true" />}
                        </span>
                        <div className="pt-0.5">
                          <div className="flex flex-wrap items-center justify-between gap-2"><h3 className="text-sm font-bold text-text-primary">{item.title}</h3><span className="text-xs text-text-tertiary">{item.date} · {item.time}</span></div>
                          <p className="mt-2 text-sm leading-relaxed text-text-secondary">{item.description}</p>
                          {item.location && <p className="mt-2 text-xs font-semibold text-text-tertiary">{item.location}</p>}
                          {item.isCorrected && <p className="mt-1 text-xs text-text-tertiary">This update was corrected by BiGSAM.</p>}
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </section>

              <aside className="space-y-6">
                <section className="motion-card rounded-3xl border border-border-subtle bg-bg-surface p-5 sm:p-6">
                  <h2 className="font-display text-xl font-bold text-text-primary">Details</h2>
                  <dl className="mt-5 space-y-4">
                    {[
                      { icon: CarrierIcon, label: 'Shipping', value: shipment.carrierType === 'Aviation' ? 'By air' : shipment.carrierType === 'Land' ? 'By road' : 'By sea' },
                      { icon: Package, label: 'Service', value: shipment.carrierName },
                      { icon: Clock3, label: 'Ship or flight', value: shipment.vesselPlaneId || 'Not added yet' },
                      { icon: Clock3, label: 'Expected arrival', value: readableDate(shipment.estimatedDeliveryAt) },
                      {
                        icon: MapPin,
                        label: 'Delivery',
                        value: shipment.deliveryMethod === 'AddressDelivery'
                          ? 'To your address'
                          : shipment.deliveryMethod === 'HubPickup'
                            ? 'Collect from the BiGSAM hub'
                            : 'Confirmed by BiGSAM',
                      },
                    ].map((item) => (
                      <div key={item.label} className="flex gap-3 border-b border-border-subtle pb-4 last:border-0 last:pb-0">
                        <item.icon className="mt-0.5 h-4 w-4 shrink-0 text-text-tertiary" aria-hidden="true" />
                        <div><dt className="text-xs text-text-tertiary">{item.label}</dt><dd className="mt-1 text-sm font-semibold text-text-primary">{item.value}</dd></div>
                      </div>
                    ))}
                  </dl>
                </section>

                <section className="motion-card rounded-3xl border border-border-subtle bg-bg-surface p-5 sm:p-6">
                  <Headphones className="h-6 w-6 text-text-secondary" aria-hidden="true" />
                  <h2 className="mt-4 font-display text-xl font-bold text-text-primary">Need help?</h2>
                  <p className="mt-2 text-sm text-text-secondary">Send us your tracking number. We will check it.</p>
                  <button type="button" onClick={() => onPageChange('support')} className="button-primary mt-5 w-full">Get help <ArrowRight className="h-4 w-4" aria-hidden="true" /></button>
                </section>
              </aside>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
};

function PackageSearchIcon() {
  return <Package className="h-6 w-6 text-text-primary" aria-hidden="true" />;
}
