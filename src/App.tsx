import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { PageId, ThemeMode } from './types';
import { readStoredJson, writeStoredJson } from './lib/storage';
import {
  changeCustomerPassword,
  CustomerPortal,
  CustomerUser,
  fetchCustomerPortal,
  loginCustomer,
  logoutCustomer,
  registerCustomer,
  refreshCustomerSession,
  requestPasswordReset,
  updateCustomerProfile,
} from './lib/customer-api';

const HomeView = lazy(() => import('./components/HomeView').then((module) => ({ default: module.HomeView })));
const ServicesView = lazy(() => import('./components/ServicesView').then((module) => ({ default: module.ServicesView })));
const CapabilitiesView = lazy(() => import('./components/CapabilitiesView').then((module) => ({ default: module.CapabilitiesView })));
const TrackingView = lazy(() => import('./components/TrackingView').then((module) => ({ default: module.TrackingView })));
const CargoNewsView = lazy(() => import('./components/CargoNewsView').then((module) => ({ default: module.CargoNewsView })));
const AboutView = lazy(() => import('./components/AboutView').then((module) => ({ default: module.AboutView })));
const DashboardView = lazy(() => import('./components/DashboardView').then((module) => ({ default: module.DashboardView })));
const RatesView = lazy(() => import('./components/RatesView').then((module) => ({ default: module.RatesView })));
const SupportView = lazy(() => import('./components/SupportView').then((module) => ({ default: module.SupportView })));

const VALID_PAGES: PageId[] = ['home', 'services', 'rates', 'capabilities', 'tracking', 'dashboard', 'support', 'about', 'news'];
const PAGE_TITLES: Record<PageId, string> = {
  home: 'Global Shipping Made Simple',
  services: 'Shipping Services',
  rates: 'Shipping Prices & Calculator',
  capabilities: 'How We Can Help',
  tracking: 'Track Your Goods',
  dashboard: 'My Account',
  support: 'Get Help',
  about: 'About BiGSAM',
  news: 'Shipping News',
};

const isShipmentList = (value: unknown): value is string[] =>
  Array.isArray(value) && value.every((item) => typeof item === 'string');

function pageFromHash(): PageId {
  const candidate = window.location.hash.replace(/^#\/?/, '').split('?')[0] as PageId;
  return VALID_PAGES.includes(candidate) ? candidate : 'home';
}

function PageLoader() {
  return (
    <div className="min-h-[60vh] grid place-items-center" role="status" aria-live="polite">
      <div className="flex items-center gap-3 text-sm text-text-secondary">
        <span className="h-5 w-5 rounded-full border-2 border-border-layout border-t-text-primary motion-safe:animate-spin" />
        Loading this page…
      </div>
    </div>
  );
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(pageFromHash);
  const [theme, setTheme] = useState<ThemeMode>(() =>
    document.documentElement.dataset.theme === 'light' ? 'light' : 'dark',
  );
  const [searchedShipmentId, setSearchedShipmentId] = useState<string | null>(null);
  const mainRef = useRef<HTMLElement>(null);

  const [user, setUser] = useState<CustomerUser | null>(null);
  const [portal, setPortal] = useState<CustomerPortal | null>(null);
  const [accountLoading, setAccountLoading] = useState(true);
  const [savedShipments, setSavedShipments] = useState<string[]>(() =>
    readStoredJson(localStorage, 'bigsam_saved_shipments', [], isShipmentList),
  );

  useEffect(() => {
    const syncFromUrl = () => setActivePage(pageFromHash());
    window.addEventListener('hashchange', syncFromUrl);
    if (!window.location.hash) window.history.replaceState(null, '', '#/home');
    return () => window.removeEventListener('hashchange', syncFromUrl);
  }, []);

  useEffect(() => {
    document.title = `${PAGE_TITLES[activePage]} | BiGSAM Global Logistics`;
  }, [activePage]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.querySelector<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#000000' : '#ffffff');
    try {
      localStorage.setItem('bigsam_theme', theme);
    } catch {
      // The visible theme still works when storage is unavailable.
    }
  }, [theme]);

  useEffect(() => {
    let active = true;
    void refreshCustomerSession().then((restored) => {
      if (active) setUser(restored);
    }).finally(() => {
      if (active) setAccountLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!user) {
      setPortal(null);
      return;
    }
    let active = true;
    setAccountLoading(true);
    void fetchCustomerPortal()
      .then((result) => {
        if (active) {
          setPortal(result);
          setSavedShipments((current) => {
            const next = Array.from(new Set([
              ...result.recentShipments.map((shipment) => shipment.trackingNumber),
              ...current,
            ])).slice(0, 20);
            writeStoredJson(localStorage, 'bigsam_saved_shipments', next);
            return next;
          });
        }
      })
      .catch(() => {
        if (active) setPortal(null);
      })
      .finally(() => {
        if (active) setAccountLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user?.id]);

  const handlePageChange = (page: PageId) => {
    if (activePage !== page) {
      window.location.hash = `/${page}`;
      setActivePage(page);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
    window.setTimeout(() => mainRef.current?.focus({ preventScroll: true }), 0);
  };

  const handleLogin = async (email: string, password: string) => {
    setAccountLoading(true);
    try {
      const nextUser = await loginCustomer(email, password);
      setUser(nextUser);
      handlePageChange('dashboard');
    } finally {
      setAccountLoading(false);
    }
  };

  const handleRegister = async (
    fullName: string,
    email: string,
    password: string,
    countryCode: string,
  ) => {
    setAccountLoading(true);
    try {
      const nextUser = await registerCustomer(fullName, email, password, countryCode);
      setUser(nextUser);
      handlePageChange('dashboard');
    } finally {
      setAccountLoading(false);
    }
  };

  const handleLogout = async () => {
    await logoutCustomer();
    setUser(null);
    setPortal(null);
    handlePageChange('home');
  };

  const reloadPortal = async () => {
    const result = await fetchCustomerPortal();
    setPortal(result);
    return result;
  };

  const handleProfileUpdate = async (
    fullName: string,
    phone: string,
    companyName: string | null,
    isBusiness: boolean,
  ) => {
    await updateCustomerProfile(fullName, phone, companyName, isBusiness);
    const updated = await reloadPortal();
    setUser((current) => current ? { ...current, fullName: updated.customer.fullName } : current);
  };

  const handleSaveShipment = (id: string) => {
    const cleanedId = id.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '').slice(0, 40);
    if (!cleanedId) return;
    setSavedShipments((current) => {
      if (current.includes(cleanedId)) return current;
      const next = [...current, cleanedId].slice(-20);
      writeStoredJson(localStorage, 'bigsam_saved_shipments', next);
      return next;
    });
  };

  const handleRemoveShipment = (id: string) => {
    setSavedShipments((current) => {
      const next = current.filter((item) => item !== id.trim().toUpperCase());
      writeStoredJson(localStorage, 'bigsam_saved_shipments', next);
      return next;
    });
  };

  const handleSearchShipment = (id: string) => {
    setSearchedShipmentId(id.trim().toUpperCase().slice(0, 40));
    handlePageChange('tracking');
  };

  const page = useMemo(() => {
    const shared = { onPageChange: handlePageChange };
    switch (activePage) {
      case 'services': return <ServicesView {...shared} />;
      case 'capabilities': return <CapabilitiesView {...shared} />;
      case 'rates': return <RatesView {...shared} />;
      case 'support': return <SupportView {...shared} />;
      case 'tracking': return (
        <TrackingView {...shared} searchedShipmentId={searchedShipmentId} isLoggedIn={!!user}
          savedShipments={savedShipments} onSaveShipment={handleSaveShipment} onRemoveShipment={handleRemoveShipment} />
      );
      case 'dashboard': return (
        <DashboardView {...shared} onSearchShipment={handleSearchShipment} isLoggedIn={!!user} user={user}
          portal={portal} accountLoading={accountLoading} onLogin={handleLogin}
          onRegister={handleRegister}
          onLogout={handleLogout} onUpdateProfile={handleProfileUpdate}
          onChangePassword={changeCustomerPassword} onRequestPasswordReset={requestPasswordReset} />
      );
      case 'news': return <CargoNewsView {...shared} />;
      case 'about': return <AboutView {...shared} />;
      default: return <HomeView {...shared} onSearchShipment={handleSearchShipment} />;
    }
  }, [activePage, searchedShipmentId, savedShipments, user, portal, accountLoading]);

  return (
    <div className="min-h-screen flex flex-col bg-bg-app font-sans overflow-x-clip">
      <a className="skip-link" href="#main-content">Skip to main content</a>
      <Header activePage={activePage} onPageChange={handlePageChange} onSearchShipment={handleSearchShipment}
        isLoggedIn={!!user} userName={user?.fullName ?? ''} theme={theme}
        onToggleTheme={() => setTheme((current) => current === 'dark' ? 'light' : 'dark')} />

      <main id="main-content" ref={mainRef} tabIndex={-1} className="flex-grow outline-none">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={activePage}
              className="page-stage"
              initial={{ opacity: 0, y: 16, scale: 0.996 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.998 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
            >
              {page}
            </motion.div>
          </AnimatePresence>
        </Suspense>
      </main>

      <Footer onPageChange={handlePageChange} showCta={activePage !== 'services' && activePage !== 'dashboard'} />
    </div>
  );
}
