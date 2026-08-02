import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowRight,
  Bell,
  Building2,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  LockKeyhole,
  LogIn,
  LogOut,
  Mail,
  MapPin,
  PackageCheck,
  PackageSearch,
  Pencil,
  Phone,
  Plus,
  ShieldCheck,
  Smartphone,
  Trash2,
  User,
} from 'lucide-react';
import containerStorageImg from '../assets/images/container_storage.jpg';
import {
  AccountAction,
  confirmCustomerEmail,
  CustomerPortal,
  CustomerPortalShipment,
  CustomerSession,
  CustomerUser,
  fetchCustomerSessions,
  fetchNotificationSettings,
  NotificationSettings,
  requestCustomerEmailVerification,
  resetCustomerPassword,
  revokeCustomerSession,
  updateNotificationSettings,
} from '../lib/customer-api';
import { PageId } from '../types';

interface DashboardViewProps {
  onPageChange: (page: PageId) => void;
  onSearchShipment: (id: string) => void;
  isLoggedIn: boolean;
  user: CustomerUser | null;
  portal: CustomerPortal | null;
  accountLoading: boolean;
  onLogin: (email: string, password: string) => Promise<void>;
  onRegister: (fullName: string, email: string, password: string, countryCode: string) => Promise<void>;
  onLogout: () => Promise<void>;
  onUpdateProfile: (name: string, phone: string, companyName: string | null, isBusiness: boolean) => Promise<void>;
  onChangePassword: (currentPassword: string, newPassword: string) => Promise<void>;
  onRequestPasswordReset: (email: string) => Promise<AccountAction>;
}

type AccountTab = 'shipments' | 'account';

const notificationRows: Array<{
  key: keyof NotificationSettings;
  label: string;
  description: string;
}> = [
  { key: 'emailEnabled', label: 'Email', description: 'Get updates by email.' },
  { key: 'smsEnabled', label: 'Text message', description: 'Get updates by SMS.' },
  { key: 'whatsAppEnabled', label: 'WhatsApp', description: 'Get updates on WhatsApp.' },
  { key: 'operationalUpdates', label: 'Shipment updates', description: 'Know when your goods move or arrive.' },
  { key: 'marketingUpdates', label: 'Offers and news', description: 'Hear about useful services and offers.' },
];

const passwordIsStrong = (value: string) =>
  value.length >= 12 &&
  /[A-Z]/.test(value) &&
  /[a-z]/.test(value) &&
  /\d/.test(value) &&
  /[^A-Za-z0-9]/.test(value);

const actionParams = () => {
  const query = window.location.hash.split('?')[1] ?? '';
  const params = new URLSearchParams(query);
  return {
    resetToken: params.get('token') && params.get('mode') === 'reset' ? params.get('token')! : '',
    verifyToken: params.get('token') && params.get('mode') === 'verify' ? params.get('token')! : '',
  };
};

const simpleStatus = (status: string) => {
  if (status === 'Delivered') return 'Delivered';
  if (status === 'OnHold' || status === 'Delayed' || status === 'Cancelled') return 'Needs attention';
  if (['Logged', 'ReceivedAtWarehouse', 'AssignedToBatch', 'PickupScheduled', 'PickedUp', 'IncomingToWarehouse']
    .includes(status)) return 'Getting ready';
  return 'On the way';
};

const statusStyle = (status: string) => {
  if (status === 'Delivered') return 'status-success';
  if (status === 'OnHold' || status === 'Delayed' || status === 'Cancelled') return 'status-warning';
  return 'status-neutral';
};

const shipmentProgress = (shipment: CustomerPortalShipment) => {
  const values: Record<string, number> = {
    Logged: 8,
    PickupScheduled: 12,
    PickedUp: 20,
    IncomingToWarehouse: 20,
    ReceivedAtWarehouse: 28,
    AssignedToBatch: 38,
    InTransit: 60,
    ArrivedAtDestinationHub: 78,
    OutForDelivery: 90,
    Delivered: 100,
    Delayed: 55,
    OnHold: 55,
    Cancelled: 0,
  };
  return values[shipment.status] ?? 10;
};

const shortDate = (value: string) =>
  new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })
    .format(new Date(value));

interface ToggleProps {
  checked: boolean;
  label: string;
  description: string;
  onChange: () => void;
}

function Toggle({ checked, label, description, onChange }: ToggleProps) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border-subtle py-4 last:border-0">
      <div>
        <p className="text-sm font-semibold text-text-primary">{label}</p>
        <p className="mt-1 text-sm text-text-secondary">{description}</p>
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={onChange}
        className={`relative h-7 w-12 shrink-0 rounded-full border transition-colors ${
          checked ? 'border-btn-primary bg-btn-primary' : 'border-border-layout bg-bg-surface-muted'
        }`}
      >
        <span className={`absolute left-0 top-1 h-5 w-5 rounded-full transition-transform ${
          checked ? 'translate-x-5 bg-text-on-primary' : 'translate-x-1 bg-text-secondary'
        }`} />
      </button>
    </div>
  );
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  onPageChange,
  onSearchShipment,
  isLoggedIn,
  user,
  portal,
  accountLoading,
  onLogin,
  onRegister,
  onLogout,
  onUpdateProfile,
  onChangePassword,
  onRequestPasswordReset,
}) => {
  const initialAction = useMemo(actionParams, []);
  const [emailInput, setEmailInput] = useState('');
  const [passwordInput, setPasswordInput] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [fullNameInput, setFullNameInput] = useState('');
  const [countryInput, setCountryInput] = useState('NG');
  const [showPassword, setShowPassword] = useState(false);
  const [authMessage, setAuthMessage] = useState('');
  const [authBusy, setAuthBusy] = useState(false);
  const [resetToken, setResetToken] = useState(initialAction.resetToken);
  const [resetPassword, setResetPassword] = useState('');
  const [resetConfirm, setResetConfirm] = useState('');
  const [activeTab, setActiveTab] = useState<AccountTab>('shipments');
  const [notificationSettings, setNotificationSettings] = useState<NotificationSettings>({
    emailEnabled: true,
    smsEnabled: true,
    whatsAppEnabled: true,
    operationalUpdates: true,
    marketingUpdates: false,
  });
  const [editingProfile, setEditingProfile] = useState(false);
  const [profileName, setProfileName] = useState('');
  const [profilePhone, setProfilePhone] = useState('');
  const [profileCompany, setProfileCompany] = useState('');
  const [profileBusiness, setProfileBusiness] = useState(false);
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [securityMessage, setSecurityMessage] = useState('');
  const [sessions, setSessions] = useState<CustomerSession[]>([]);
  const [verifiedLocally, setVerifiedLocally] = useState(false);

  useEffect(() => {
    setProfileName(portal?.customer.fullName ?? user?.fullName ?? '');
    setProfilePhone(portal?.customer.phone ?? '');
    setProfileCompany(portal?.customer.companyName ?? '');
    setProfileBusiness(portal?.customer.isBusiness ?? false);
  }, [portal, user]);

  useEffect(() => {
    if (!isLoggedIn) return;
    void Promise.all([fetchNotificationSettings(), fetchCustomerSessions()])
      .then(([settings, sessionRows]) => {
        setNotificationSettings(settings);
        setSessions(sessionRows);
      })
      .catch(() => setSecurityMessage('Some account settings could not be loaded.'));
  }, [isLoggedIn]);

  useEffect(() => {
    if (!initialAction.verifyToken) return;
    setAuthBusy(true);
    void confirmCustomerEmail(initialAction.verifyToken)
      .then(() => {
        setVerifiedLocally(true);
        setAuthMessage('Your email is verified. You can now log in.');
        window.history.replaceState(null, '', '#/dashboard');
      })
      .catch((error: unknown) => {
        setAuthMessage(error instanceof Error ? error.message : 'This verification link is not valid.');
      })
      .finally(() => setAuthBusy(false));
  }, [initialAction.verifyToken]);

  const shipments = portal?.recentShipments ?? [];
  const movingCount = portal?.activeShipments ?? 0;
  const deliveredCount = portal?.deliveredShipments ?? 0;
  const emailVerified = verifiedLocally || !!user?.emailVerified;

  const handleAuthSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setAuthMessage('');
    if (authMode === 'register' && !fullNameInput.trim()) return setAuthMessage('Enter your full name.');
    if (!emailInput.trim()) return setAuthMessage('Enter your email.');
    if (!passwordInput) return setAuthMessage('Enter your password.');
    if (authMode === 'register' && !passwordIsStrong(passwordInput)) {
      return setAuthMessage('Use 12 or more characters with a capital letter, small letter, number and symbol.');
    }
    setAuthBusy(true);
    try {
      if (authMode === 'register') {
        await onRegister(fullNameInput, emailInput, passwordInput, countryInput);
      } else {
        await onLogin(emailInput, passwordInput);
      }
      setFullNameInput('');
      setEmailInput('');
      setPasswordInput('');
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'We could not log you in.');
    } finally {
      setAuthBusy(false);
    }
  };

  const requestReset = async () => {
    if (!emailInput.trim()) return setAuthMessage('Enter your email first.');
    setAuthBusy(true);
    try {
      const action = await onRequestPasswordReset(emailInput);
      if (action.actionToken) {
        setResetToken(action.actionToken);
        setAuthMessage('Enter a new password below.');
      } else {
        setAuthMessage('Check your email for the next step.');
      }
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'Please try again.');
    } finally {
      setAuthBusy(false);
    }
  };

  const completeReset = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!passwordIsStrong(resetPassword)) {
      return setAuthMessage('Use 12 or more characters with a capital letter, small letter, number and symbol.');
    }
    if (resetPassword !== resetConfirm) return setAuthMessage('The two passwords do not match.');
    setAuthBusy(true);
    try {
      await resetCustomerPassword(resetToken, resetPassword);
      setResetToken('');
      setResetPassword('');
      setResetConfirm('');
      setAuthMessage('Password changed. You can now log in.');
      window.history.replaceState(null, '', '#/dashboard');
    } catch (error) {
      setAuthMessage(error instanceof Error ? error.message : 'We could not change the password.');
    } finally {
      setAuthBusy(false);
    }
  };

  const saveProfile = async () => {
    if (!profileName.trim()) return setSecurityMessage('Enter your name.');
    try {
      await onUpdateProfile(
        profileName.trim(),
        profilePhone.trim(),
        profileCompany.trim() || null,
        profileBusiness,
      );
      setEditingProfile(false);
      setSecurityMessage('Profile saved.');
    } catch (error) {
      setSecurityMessage(error instanceof Error ? error.message : 'We could not save your profile.');
    }
  };

  const handlePasswordSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!currentPassword || !passwordIsStrong(newPassword)) {
      return setSecurityMessage('Use 12 or more characters with a capital letter, small letter, number and symbol.');
    }
    try {
      await onChangePassword(currentPassword, newPassword);
      setSecurityMessage('Your password was changed.');
      setCurrentPassword('');
      setNewPassword('');
    } catch (error) {
      setSecurityMessage(error instanceof Error ? error.message : 'We could not change your password.');
    }
  };

  const saveNotificationSetting = async (key: keyof NotificationSettings, value: boolean) => {
    const previous = notificationSettings;
    const next = { ...previous, [key]: value };
    setNotificationSettings(next);
    try {
      await updateNotificationSettings(next);
    } catch {
      setNotificationSettings(previous);
      setSecurityMessage('We could not save that update setting.');
    }
  };

  const verifyEmail = async () => {
    try {
      const action = await requestCustomerEmailVerification();
      if (action.actionToken) {
        await confirmCustomerEmail(action.actionToken);
        setVerifiedLocally(true);
        setSecurityMessage('Your email is now verified.');
      } else {
        setSecurityMessage('Check your email for the verification link.');
      }
    } catch (error) {
      setSecurityMessage(error instanceof Error ? error.message : 'We could not start email verification.');
    }
  };

  const removeSession = async (sessionId: string) => {
    try {
      await revokeCustomerSession(sessionId);
      setSessions((current) => current.filter((session) => session.id !== sessionId));
      setSecurityMessage('The session was removed.');
    } catch (error) {
      setSecurityMessage(error instanceof Error ? error.message : 'We could not remove that session.');
    }
  };

  if (!isLoggedIn || !user) {
    return (
      <main className="min-h-[calc(100svh-80px)] bg-bg-app sm:min-h-[calc(100svh-96px)]">
        <div className="mx-auto grid min-h-[inherit] max-w-[1600px] lg:grid-cols-[1.05fr_0.95fr]">
          <section className="group media-frame relative hidden min-h-[720px] overflow-hidden border-r border-white/10 lg:block">
            <img src={containerStorageImg} alt="BiGSAM shipping containers" className="media-reveal absolute inset-0 h-full w-full object-cover" fetchPriority="high" decoding="async" />
            <div className="media-shade absolute inset-0 bg-gradient-to-t from-black via-black/55 to-black/25" />
            <div className="relative flex h-full flex-col justify-between p-12 xl:p-16">
              <div className="flex items-center gap-3">
                <img src="/brand/bigsam-logo-192.png" alt="" className="h-12 w-12 object-contain" />
                <p className="font-display text-lg font-bold text-white">BiGSAM Global Logistics</p>
              </div>
              <div className="max-w-lg">
                <p className="section-label text-white/65">Your account</p>
                <h1 className="page-title mt-4 font-display font-bold text-white">Your shipments in one place.</h1>
                <div className="mt-8 grid gap-4 sm:grid-cols-3">
                  {[
                    { icon: PackageSearch, label: 'Track goods' },
                    { icon: MapPin, label: 'See updates' },
                    { icon: Bell, label: 'Get alerts' },
                  ].map((item) => (
                    <div key={item.label} className="rounded-2xl border border-white/15 bg-black/35 p-4 backdrop-blur-md">
                      <item.icon className="h-5 w-5 text-white" aria-hidden="true" />
                      <p className="mt-3 text-sm font-semibold text-white">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm text-white/60">Simple updates. Clear help. Safe shipping.</p>
            </div>
          </section>

          <section className="flex items-center justify-center px-4 py-10 sm:px-8 lg:px-12">
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
              <div className="mb-8 flex items-center gap-3 lg:hidden">
                <img src="/brand/bigsam-logo-192.png" alt="" className="h-11 w-11 object-contain" />
                <p className="font-display text-lg font-bold text-text-primary">BiGSAM</p>
              </div>
              <div className="mb-7">
                <h2 className="font-display text-3xl font-bold text-text-primary sm:text-4xl">
                  {resetToken
                    ? 'Choose a new password'
                    : authMode === 'register'
                      ? 'Create your account'
                      : 'Welcome back'}
                </h2>
                <p className="mt-2 text-base text-text-secondary">
                  {resetToken
                    ? 'Make it strong and easy for you to remember.'
                    : authMode === 'register'
                      ? 'Use the same details you gave BiGSAM.'
                      : 'Enter your email and password.'}
                </p>
              </div>

              {resetToken ? (
                <form onSubmit={completeReset} className="space-y-5">
                  <div>
                    <label htmlFor="reset-password" className="field-label">New password</label>
                    <div className="field-shell"><KeyRound className="h-5 w-5 text-text-tertiary" /><input id="reset-password" className="field-input" type="password" autoComplete="new-password" value={resetPassword} onChange={(event) => setResetPassword(event.target.value)} /></div>
                  </div>
                  <div>
                    <label htmlFor="reset-confirm" className="field-label">Type it again</label>
                    <div className="field-shell"><LockKeyhole className="h-5 w-5 text-text-tertiary" /><input id="reset-confirm" className="field-input" type="password" autoComplete="new-password" value={resetConfirm} onChange={(event) => setResetConfirm(event.target.value)} /></div>
                  </div>
                  {authMessage && <p role="status" className="form-error rounded-xl border px-4 py-3 text-sm">{authMessage}</p>}
                  <button type="submit" disabled={authBusy} className="button-primary w-full">Save password</button>
                  <button type="button" onClick={() => setResetToken('')} className="button-secondary w-full">Back to login</button>
                </form>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-5" noValidate>
                  {authMode === 'register' && (
                    <div>
                      <label htmlFor="account-name" className="field-label">Full name</label>
                      <div className="field-shell">
                        <User className="h-5 w-5 text-text-tertiary" aria-hidden="true" />
                        <input id="account-name" className="field-input" type="text" autoComplete="name" placeholder="Your full name" maxLength={150} value={fullNameInput} onChange={(event) => setFullNameInput(event.target.value)} />
                      </div>
                    </div>
                  )}
                  <div>
                    <label htmlFor="account-email" className="field-label">Email</label>
                    <div className="field-shell">
                      <Mail className="h-5 w-5 text-text-tertiary" aria-hidden="true" />
                      <input id="account-email" className="field-input" type="email" inputMode="email" autoComplete="email" placeholder="name@example.com" maxLength={254} value={emailInput} onChange={(event) => setEmailInput(event.target.value)} />
                    </div>
                  </div>
                  <div>
                    <div className="mb-2 flex items-center justify-between gap-3">
                      <label htmlFor="account-password" className="field-label mb-0">Password</label>
                      {authMode === 'login' && <button type="button" onClick={() => void requestReset()} className="text-sm font-semibold text-text-secondary hover:text-text-primary">Forgot password?</button>}
                    </div>
                    <div className="field-shell">
                      <LockKeyhole className="h-5 w-5 text-text-tertiary" aria-hidden="true" />
                      <input id="account-password" className="field-input" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Your password" maxLength={128} value={passwordInput} onChange={(event) => setPasswordInput(event.target.value)} />
                      <button type="button" onClick={() => setShowPassword((value) => !value)} className="-mr-2 grid h-10 w-10 place-items-center rounded-lg text-text-tertiary hover:bg-bg-surface-muted hover:text-text-primary" aria-label={showPassword ? 'Hide password' : 'Show password'}>
                        {showPassword ? <EyeOff className="h-5 w-5" /> : <Eye className="h-5 w-5" />}
                      </button>
                    </div>
                    {authMode === 'register' && <p className="mt-2 text-xs leading-relaxed text-text-tertiary">12 or more characters with a capital letter, small letter, number and symbol.</p>}
                  </div>
                  {authMode === 'register' && (
                    <div>
                      <label htmlFor="account-country" className="field-label">Country</label>
                      <div className="field-shell">
                        <MapPin className="h-5 w-5 text-text-tertiary" aria-hidden="true" />
                        <select id="account-country" className="field-input bg-transparent" autoComplete="country" value={countryInput} onChange={(event) => setCountryInput(event.target.value)}>
                          <option value="NG">Nigeria</option>
                          <option value="GB">United Kingdom</option>
                          <option value="CN">China</option>
                          <option value="GH">Ghana</option>
                          <option value="US">United States</option>
                          <option value="CA">Canada</option>
                          <option value="AE">United Arab Emirates</option>
                          <option value="ZA">South Africa</option>
                          <option value="IE">Ireland</option>
                          <option value="DE">Germany</option>
                        </select>
                      </div>
                    </div>
                  )}
                  {authMessage && <p role="status" className="form-error rounded-xl border px-4 py-3 text-sm">{authMessage}</p>}
                  <button type="submit" disabled={authBusy || accountLoading} className="button-primary w-full disabled:cursor-wait disabled:opacity-60">
                    {authMode === 'login' ? <LogIn className="h-4 w-4" aria-hidden="true" /> : <User className="h-4 w-4" aria-hidden="true" />}
                    {authBusy ? 'Please wait' : authMode === 'register' ? 'Sign up' : 'Log in'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAuthMode((mode) => mode === 'login' ? 'register' : 'login');
                      setAuthMessage('');
                    }}
                    className="button-secondary w-full"
                  >
                    {authMode === 'login' ? 'Create an account' : 'I already have an account'}
                  </button>
                </form>
              )}

              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-border-subtle bg-bg-surface p-4">
                <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true" />
                <p className="text-sm leading-relaxed text-text-secondary"><strong className="text-text-primary">Need account access?</strong> Contact BiGSAM. We will link your existing client record safely.</p>
              </div>
            </motion.div>
          </section>
        </div>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <section className="surface-card overflow-hidden p-6 sm:p-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-4">
            <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-btn-primary text-xl font-bold text-text-on-primary sm:h-16 sm:w-16">{user.fullName.slice(0, 1).toUpperCase()}</div>
            <div className="min-w-0">
              <p className="section-label">My account</p>
              <h1 className="mt-1 truncate font-display text-xl font-bold text-text-primary sm:text-3xl">Hello, {user.fullName.split(' ')[0]}</h1>
              <p className="mt-1 truncate text-sm text-text-secondary">{user.email}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <button type="button" onClick={() => onPageChange('tracking')} className="button-primary"><PackageSearch className="h-4 w-4" /> Track goods</button>
            <button type="button" onClick={onLogout} className="button-secondary"><LogOut className="h-4 w-4" /> Log out</button>
          </div>
        </div>
        {user.mustChangePassword && (
          <button type="button" onClick={() => setActiveTab('account')} className="mt-5 w-full rounded-2xl border border-amber-500/35 bg-amber-500/10 p-4 text-left text-sm text-text-primary">
            Change your temporary password before using this account.
          </button>
        )}
      </section>

      <nav className="mt-6 grid grid-cols-2 border-b border-border-subtle sm:flex sm:gap-2" aria-label="Account sections">
        {([
          { id: 'shipments' as const, label: 'My shipments', icon: PackageCheck },
          { id: 'account' as const, label: 'Profile & security', icon: User },
        ]).map((tab) => (
          <button key={tab.id} type="button" onClick={() => setActiveTab(tab.id)} aria-current={activeTab === tab.id ? 'page' : undefined} className={`relative flex min-h-12 items-center justify-center gap-2 px-3 text-sm font-semibold ${activeTab === tab.id ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}>
            <tab.icon className="h-4 w-4" /> {tab.label}
            {activeTab === tab.id && <motion.span layoutId="account-tab" className="absolute inset-x-2 bottom-0 h-0.5 bg-btn-primary" />}
          </button>
        ))}
      </nav>

      <AnimatePresence mode="wait" initial={false}>
        {activeTab === 'shipments' ? (
          <motion.section key="shipments" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8">
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Shipments', value: shipments.length, icon: PackageCheck },
                { label: 'Active', value: movingCount, icon: ArrowRight },
                { label: 'Delivered', value: deliveredCount, icon: CheckCircle2 },
              ].map((item) => (
                <div key={item.label} className="rounded-2xl border border-border-subtle bg-bg-surface p-5">
                  <div className="flex items-center justify-between text-text-secondary"><p className="text-sm font-medium">{item.label}</p><item.icon className="h-5 w-5" /></div>
                  <p className="mt-4 font-display text-3xl font-bold text-text-primary">{item.value}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex items-end justify-between gap-4">
              <div><p className="section-label">Your goods</p><h2 className="mt-2 font-display text-2xl font-bold text-text-primary">Shipments</h2></div>
              <button type="button" onClick={() => onPageChange('tracking')} className="button-secondary hidden sm:inline-flex"><Plus className="h-4 w-4" /> Track another</button>
            </div>
            {shipments.length === 0 ? (
              <div className="mt-5 rounded-3xl border border-dashed border-border-layout bg-bg-surface p-10 text-center">
                <PackageSearch className="mx-auto h-8 w-8 text-text-secondary" />
                <h3 className="mt-4 font-display text-xl font-bold text-text-primary">No shipments yet</h3>
                <p className="mt-2 text-sm text-text-secondary">Your linked shipments will appear here.</p>
              </div>
            ) : (
              <div className="mt-5 grid gap-4 lg:grid-cols-2">
                {shipments.map((shipment) => {
                  const progress = shipmentProgress(shipment);
                  return (
                    <article key={shipment.id} className="motion-card rounded-3xl border border-border-subtle bg-bg-surface p-5 sm:p-6">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <p className="font-mono text-sm font-bold text-text-primary">{shipment.trackingNumber}</p>
                        <span className={`rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle(shipment.status)}`}>{simpleStatus(shipment.status)}</span>
                      </div>
                      <div className="mt-6 grid grid-cols-2 gap-4">
                        <div><p className="text-xs text-text-tertiary">Goods</p><p className="mt-1 text-sm font-semibold text-text-primary">{shipment.description}</p></div>
                        <div className="text-right"><p className="text-xs text-text-tertiary">{shipment.method === 'Sea' ? 'Packages' : 'Weight'}</p><p className="mt-1 text-sm font-semibold text-text-primary">{shipment.method === 'Sea' && shipment.pieceCount > 0 ? `${shipment.pieceCount.toLocaleString()} item${shipment.pieceCount === 1 ? '' : 's'}` : `${shipment.billableWeightKg.toLocaleString()} kg`}</p></div>
                      </div>
                      {(shipment.origin || shipment.destination || shipment.method) && (
                        <div className="mt-4 rounded-2xl border border-border-subtle bg-bg-surface-muted p-4 text-sm">
                          <p className="font-semibold text-text-primary">{shipment.origin || 'BiGSAM hub'} <span aria-hidden="true">→</span> {shipment.destination || 'Destination'}</p>
                          <p className="mt-1 text-xs text-text-secondary">{shipment.method ? `${shipment.method} cargo` : 'Cargo'}{shipment.handoverMethod ? ` · ${shipment.handoverMethod === 'HubPickup' ? 'Hub collection' : 'Address delivery'}` : ''}</p>
                        </div>
                      )}
                      <div className="mt-6">
                        <div className="mb-2 flex justify-between text-xs text-text-secondary"><span>Journey</span><span>{progress}%</span></div>
                        <div className="h-2 overflow-hidden rounded-full bg-bg-surface-muted"><div className="h-full rounded-full bg-btn-primary" style={{ width: `${progress}%` }} /></div>
                      </div>
                      <p className="mt-4 text-sm text-text-secondary"><span className="font-semibold text-text-primary">Shipping cost:</span>{' '}{new Intl.NumberFormat('en-GB', { style: 'currency', currency: shipment.currency }).format(shipment.outstandingShippingCost)}</p>
                      <button type="button" onClick={() => onSearchShipment(shipment.trackingNumber)} className="button-primary mt-6 w-full">View update</button>
                    </article>
                  );
                })}
              </div>
            )}
          </motion.section>
        ) : (
          <motion.section key="account" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="mt-8 grid gap-6 lg:grid-cols-2">
            <section className="rounded-3xl border border-border-subtle bg-bg-surface p-6 sm:p-8">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3"><User className="h-5 w-5 text-text-secondary" /><h2 className="font-display text-xl font-bold text-text-primary">Profile</h2></div>
                <button type="button" onClick={() => setEditingProfile((value) => !value)} className="icon-button" aria-label="Edit profile"><Pencil className="h-4 w-4" /></button>
              </div>
              {editingProfile ? (
                <div className="mt-6 space-y-4">
                  <div><label className="field-label" htmlFor="profile-name">Name</label><div className="field-shell"><User className="h-4 w-4 text-text-tertiary" /><input id="profile-name" className="field-input" value={profileName} onChange={(event) => setProfileName(event.target.value)} /></div></div>
                  <div><label className="field-label" htmlFor="profile-phone">Phone</label><div className="field-shell"><Phone className="h-4 w-4 text-text-tertiary" /><input id="profile-phone" className="field-input" type="tel" value={profilePhone} onChange={(event) => setProfilePhone(event.target.value)} /></div></div>
                  <div><label className="field-label" htmlFor="profile-company">Company</label><div className="field-shell"><Building2 className="h-4 w-4 text-text-tertiary" /><input id="profile-company" className="field-input" value={profileCompany} onChange={(event) => setProfileCompany(event.target.value)} /></div></div>
                  <label className="flex items-center gap-3 text-sm text-text-secondary"><input type="checkbox" checked={profileBusiness} onChange={(event) => setProfileBusiness(event.target.checked)} /> This is a business account</label>
                  <button type="button" onClick={() => void saveProfile()} className="button-primary w-full">Save profile</button>
                </div>
              ) : (
                <dl className="mt-6 grid gap-3 sm:grid-cols-2">
                  {[
                    { label: 'Name', value: portal?.customer.fullName ?? user.fullName },
                    { label: 'Phone', value: portal?.customer.phone || 'Not added' },
                    { label: 'Email', value: user.email },
                    { label: 'Country', value: portal?.customer.countryCode || 'Not added' },
                    { label: 'Company', value: portal?.customer.companyName || 'Personal account' },
                    {
                      label: 'Wallet',
                      value: portal ? new Intl.NumberFormat('en-GB', { style: 'currency', currency: portal.customer.walletCurrency }).format(portal.customer.walletBalance) : 'Loading',
                    },
                  ].map((item) => (
                    <div key={item.label} className="min-w-0 rounded-2xl border border-border-subtle bg-bg-surface-muted p-4"><dt className="text-xs text-text-tertiary">{item.label}</dt><dd className="mt-1 truncate text-sm font-semibold text-text-primary">{item.value}</dd></div>
                  ))}
                </dl>
              )}
            </section>

            <section className="rounded-3xl border border-border-subtle bg-bg-surface p-6 sm:p-8">
              <div className="flex items-center gap-3"><Bell className="h-5 w-5 text-text-secondary" /><h2 className="font-display text-xl font-bold text-text-primary">Updates</h2></div>
              <div className="mt-4">
                {notificationRows.map((row) => <Toggle key={row.key} checked={notificationSettings[row.key]} onChange={() => void saveNotificationSetting(row.key, !notificationSettings[row.key])} label={row.label} description={row.description} />)}
              </div>
            </section>

            <section className="rounded-3xl border border-border-subtle bg-bg-surface p-6 sm:p-8 lg:col-span-2">
              <div className="flex items-center gap-3"><ShieldCheck className="h-5 w-5 text-text-secondary" /><h2 className="font-display text-xl font-bold text-text-primary">Security</h2></div>
              <div className="mt-6 grid gap-6 xl:grid-cols-2">
                <div className="rounded-2xl border border-border-subtle bg-bg-surface-muted p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div><p className="font-semibold text-text-primary">Email</p><p className="mt-1 text-sm text-text-secondary">{emailVerified ? 'Verified' : 'Not verified yet'}</p></div>
                    {!emailVerified && <button type="button" onClick={() => void verifyEmail()} className="button-secondary">Verify</button>}
                  </div>
                </div>
                <form onSubmit={handlePasswordSubmit} className="space-y-4 rounded-2xl border border-border-subtle bg-bg-surface-muted p-5">
                  <p className="font-semibold text-text-primary">Change password</p>
                  <div><label htmlFor="current-password" className="field-label">Current password</label><div className="field-shell"><LockKeyhole className="h-4 w-4 text-text-tertiary" /><input id="current-password" className="field-input" type="password" autoComplete="current-password" value={currentPassword} onChange={(event) => setCurrentPassword(event.target.value)} /></div></div>
                  <div><label htmlFor="new-password" className="field-label">New password</label><div className="field-shell"><KeyRound className="h-4 w-4 text-text-tertiary" /><input id="new-password" className="field-input" type="password" autoComplete="new-password" value={newPassword} onChange={(event) => setNewPassword(event.target.value)} /></div></div>
                  <p className="text-xs text-text-tertiary">Use 12 or more characters with a capital letter, small letter, number and symbol.</p>
                  <button type="submit" className="button-primary">Change password</button>
                </form>
              </div>
              <div className="mt-6">
                <div className="flex items-center gap-3"><Smartphone className="h-5 w-5 text-text-secondary" /><h3 className="font-semibold text-text-primary">Signed-in devices</h3></div>
                <div className="mt-3 grid gap-3 md:grid-cols-2">
                  {sessions.map((session) => (
                    <div key={session.id} className="flex items-center justify-between gap-4 rounded-2xl border border-border-subtle bg-bg-surface-muted p-4">
                      <div className="min-w-0"><p className="text-sm font-semibold text-text-primary">Signed in {shortDate(session.createdAt)}</p><p className="mt-1 truncate text-xs text-text-tertiary">Expires {shortDate(session.expiresAt)} · {session.createdByIp || 'Private network'}</p></div>
                      <button type="button" onClick={() => void removeSession(session.id)} className="icon-button" aria-label="Remove session"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  ))}
                  {sessions.length === 0 && <p className="text-sm text-text-secondary">No active refresh sessions were found.</p>}
                </div>
              </div>
              {securityMessage && <p role="status" className="mt-5 rounded-xl border border-border-subtle bg-bg-surface-muted p-4 text-sm text-text-secondary">{securityMessage}</p>}
            </section>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
};
