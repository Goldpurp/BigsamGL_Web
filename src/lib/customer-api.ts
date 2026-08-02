import { apiBaseUrl, apiSignal, appEnvironment } from './api-environment';

let accessToken = '';
let refreshRequest: Promise<CustomerUser | null> | null = null;

export interface CustomerUser {
  id: string;
  fullName: string;
  email: string;
  role: string;
  customerId?: string | null;
  emailVerified: boolean;
  mustChangePassword: boolean;
}

interface AuthSession {
  accessToken: string;
  accessTokenExpiresAt: string;
  user: CustomerUser;
}

export interface CustomerProfile {
  id: string;
  fullName: string;
  email: string;
  walletBalance: number;
  walletCurrency: string;
  countryCode: string;
  phone: string;
  companyName?: string | null;
  isBusiness: boolean;
  createdAt: string;
  accountType: string;
}

export interface CustomerPortalShipment {
  id: string;
  trackingNumber: string;
  invoiceNumber?: string | null;
  markerCode: string;
  description: string;
  status: string;
  billableWeightKg: number;
  outstandingShippingCost: number;
  currency: string;
  createdAt: string;
  method?: string | null;
  origin?: string | null;
  destination?: string | null;
  handoverMethod?: string | null;
  pieceCount: number;
}

export interface CustomerPortal {
  customer: CustomerProfile;
  activeShipments: number;
  deliveredShipments: number;
  recentShipments: CustomerPortalShipment[];
}

export interface NotificationSettings {
  emailEnabled: boolean;
  smsEnabled: boolean;
  whatsAppEnabled: boolean;
  operationalUpdates: boolean;
  marketingUpdates: boolean;
}

export interface AccountAction {
  message: string;
  actionToken?: string | null;
  expiresAt?: string | null;
}

export interface CustomerSession {
  id: string;
  createdAt: string;
  expiresAt: string;
  createdByIp: string;
}

type RequestOptions = Omit<RequestInit, 'body'> & {
  body?: unknown;
  authenticated?: boolean;
  retry?: boolean;
};

const errorMessage = async (response: Response) => {
  try {
    const payload = await response.json() as Record<string, unknown>;
    if (typeof payload.detail === 'string') return payload.detail;
    if (typeof payload.message === 'string') return payload.message;
    if (typeof payload.title === 'string') return payload.title;
    if (payload.errors && typeof payload.errors === 'object') {
      const first = Object.values(payload.errors as Record<string, unknown>)[0];
      if (Array.isArray(first) && typeof first[0] === 'string') return first[0];
    }
  } catch {
    // Use the clear status fallback below.
  }
  if (response.status === 401) return 'Your email or password is not correct.';
  if (response.status === 429) return 'Too many tries. Please wait and try again.';
  return 'We could not complete that request. Please try again.';
};

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { authenticated = false, retry = true, body, headers, ...init } = options;
  const response = await fetch(`${apiBaseUrl}${path}`, {
    ...init,
    signal: apiSignal(init.signal),
    credentials: 'include',
    headers: {
      Accept: 'application/json',
      'X-BiGSAM-App-Environment': appEnvironment,
      ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}),
      ...(authenticated && accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...headers,
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });

  if (response.status === 401 && authenticated && retry) {
    const restored = await refreshCustomerSession();
    if (restored) return request<T>(path, { ...options, retry: false });
  }
  if (!response.ok) throw new Error(await errorMessage(response));
  if (response.status === 204) return undefined as T;
  return response.json() as Promise<T>;
}

const acceptCustomerSession = (session: AuthSession) => {
  if (session.user.role !== 'Customer' || !session.user.customerId) {
    accessToken = '';
    throw new Error('This sign-in is for customer accounts only.');
  }

  accessToken = session.accessToken;
  return session.user;
};

export async function loginCustomer(email: string, password: string) {
  const session = await request<AuthSession>('/api/auth/login', {
    method: 'POST',
    body: { email: email.trim(), password },
  });
  return acceptCustomerSession(session);
}

export async function registerCustomer(
  fullName: string,
  email: string,
  password: string,
  countryCode: string,
) {
  const session = await request<AuthSession>('/api/auth/register', {
    method: 'POST',
    body: {
      fullName: fullName.trim(),
      email: email.trim(),
      password,
      countryCode: countryCode.trim().toUpperCase(),
    },
  });
  return acceptCustomerSession(session);
}

export async function refreshCustomerSession(): Promise<CustomerUser | null> {
  if (refreshRequest) return refreshRequest;
  refreshRequest = request<AuthSession>('/api/auth/refresh', {
    method: 'POST',
    body: {},
    retry: false,
  }).then(acceptCustomerSession).catch(() => {
    accessToken = '';
    return null;
  }).finally(() => {
    refreshRequest = null;
  });
  return refreshRequest;
}

export async function logoutCustomer() {
  try {
    await request<void>('/api/auth/logout', { method: 'POST', body: {}, retry: false });
  } finally {
    accessToken = '';
  }
}

export const fetchCustomerPortal = () =>
  request<CustomerPortal>('/api/customer-portal', { authenticated: true });

export async function updateCustomerProfile(
  fullName: string,
  phone: string,
  companyName: string | null,
  isBusiness: boolean,
) {
  await request<void>('/api/customer-portal/profile', {
    method: 'PATCH',
    authenticated: true,
    body: { fullName, phone, companyName, isBusiness },
  });
}

export async function changeCustomerPassword(currentPassword: string, newPassword: string) {
  await request<void>('/api/auth/change-password', {
    method: 'POST',
    authenticated: true,
    body: { currentPassword, newPassword },
  });
}

export async function requestPasswordReset(email: string) {
  return request<AccountAction>('/api/auth/forgot-password', {
    method: 'POST',
    body: { email: email.trim() },
  });
}

export async function resetCustomerPassword(token: string, newPassword: string) {
  await request<void>('/api/auth/reset-password', {
    method: 'POST',
    body: { token, newPassword },
  });
}

export async function requestCustomerEmailVerification() {
  return request<AccountAction>('/api/auth/email-verification/request', {
    method: 'POST',
    authenticated: true,
  });
}

export async function confirmCustomerEmail(token: string) {
  await request<void>('/api/auth/email-verification/confirm', {
    method: 'POST',
    body: { token },
  });
}

export const fetchCustomerSessions = () =>
  request<CustomerSession[]>('/api/auth/sessions', { authenticated: true });

export async function revokeCustomerSession(sessionId: string) {
  await request<void>(`/api/auth/sessions/${encodeURIComponent(sessionId)}`, {
    method: 'DELETE',
    authenticated: true,
  });
}

export const fetchNotificationSettings = () =>
  request<NotificationSettings>('/api/customer-portal/notification-preferences', {
    authenticated: true,
  });

export const updateNotificationSettings = (settings: NotificationSettings) =>
  request<void>('/api/customer-portal/notification-preferences', {
    method: 'PUT',
    authenticated: true,
    body: settings,
  });
