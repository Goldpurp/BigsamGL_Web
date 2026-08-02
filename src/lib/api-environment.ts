export const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL ?? '').replace(/\/+$/, '');
export const appEnvironment =
  import.meta.env.VITE_APP_ENV === 'production' ? 'production' : 'local';

if (appEnvironment === 'production') {
  const url = new URL(apiBaseUrl);
  if (url.protocol !== 'https:' || url.username || url.password) {
    throw new Error('The production API URL must use secure HTTPS.');
  }
}

export const apiSignal = (signal?: AbortSignal | null, timeoutMs = 15_000) => {
  const timeout = AbortSignal.timeout(timeoutMs);
  return signal ? AbortSignal.any([signal, timeout]) : timeout;
};
