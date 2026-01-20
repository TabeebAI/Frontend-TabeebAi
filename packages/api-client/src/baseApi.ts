import axios, { AxiosError, AxiosHeaders, type InternalAxiosRequestConfig } from "axios";

export const TABEEB_API_BASE = "http://192.168.15.111:8000";
export const TABEEB_WATCH_API_BASE = "http://192.168.15.111:8001";

let authToken: string | null = null;
let csrfToken: string | null = null;

let refreshPromise: Promise<string | null> | null = null;
let refreshTimer: ReturnType<typeof setTimeout> | null = null;

const AUTH_SCHEME = "Bearer";
const SAFE_METHODS = new Set(["get", "head", "options", "trace"]);
const REFRESH_ENDPOINT = "/refresh";
const REFRESH_INTERVAL_MS = 270_000;

function getCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const match = document.cookie.match(new RegExp(`(^|;\\s*)${name}=([^;]*)`));
  const value = match?.[2];
  return value ? decodeURIComponent(value) : null;
}

export const baseApi = axios.create({
  baseURL: TABEEB_API_BASE,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

export const baseApiWatch = axios.create({
  baseURL: TABEEB_WATCH_API_BASE,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

const refreshApi = axios.create({
  baseURL: TABEEB_API_BASE,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

function applyAuthHeaderToAxios(token: string | null) {
  if (token) {
    baseApi.defaults.headers.common.Authorization = `${AUTH_SCHEME} ${token}`;
    baseApiWatch.defaults.headers.common.Authorization = `${AUTH_SCHEME} ${token}`;
    refreshApi.defaults.headers.common.Authorization = `${AUTH_SCHEME} ${token}`;
  } else {
    delete baseApi.defaults.headers.common.Authorization;
    delete baseApiWatch.defaults.headers.common.Authorization;
    delete refreshApi.defaults.headers.common.Authorization;
  }
}

export function setAuthToken(token: string | null) {
  authToken = token;

  applyAuthHeaderToAxios(token);

  if (typeof window === "undefined") return;

  if (token) scheduleRefresh();
  else clearRefreshTimer();
}

export function setCsrfToken(token: string | null) {
  csrfToken = token;
}

function clearRefreshTimer() {
  if (refreshTimer) {
    clearTimeout(refreshTimer);
    refreshTimer = null;
  }
}

function scheduleRefresh() {
  clearRefreshTimer();
  refreshTimer = setTimeout(async () => {
    try {
      await refreshAccessToken();
    } finally {
      if (authToken) scheduleRefresh();
    }
  }, REFRESH_INTERVAL_MS);
}

function isRefreshRequest(config?: InternalAxiosRequestConfig) {
  return (config?.url ?? "").includes(REFRESH_ENDPOINT);
}

function setHeader(config: InternalAxiosRequestConfig, key: string, value: string) {
  if (config.headers instanceof AxiosHeaders) config.headers.set(key, value);
  else {
    config.headers = config.headers ?? {};
    (config.headers as Record<string, string>)[key] = value;
  }
}

function removeHeader(config: InternalAxiosRequestConfig, key: string) {
  if (config.headers instanceof AxiosHeaders) config.headers.delete(key);
  else if (config.headers) delete (config.headers as any)[key];
}

async function refreshAccessToken(): Promise<string | null> {
  if (refreshPromise) return refreshPromise;

  const cookieCsrf = getCookie("csrftoken");
  const csrfToUse = csrfToken ?? cookieCsrf ?? null;

  refreshPromise = refreshApi
    .post(
      REFRESH_ENDPOINT,
      undefined,
      csrfToUse ? { headers: { "X-CSRFToken": csrfToUse } } : undefined
    )
    .then((res) => {
      const data = res.data as { access?: string; token?: string; csrftoken?: string };
      const nextAccess = data.access ?? data.token ?? null;

      if (nextAccess) setAuthToken(nextAccess);
      if (typeof data.csrftoken === "string") setCsrfToken(data.csrftoken);

      return nextAccess;
    })
    .catch((error: AxiosError) => {
      if (error?.response?.status === 401) {
        setAuthToken(null);
        setCsrfToken(null);
        return null;
      }
      throw error;
    })
    .finally(() => {
      refreshPromise = null;
    });

  return refreshPromise;
}

baseApi.interceptors.request.use(
  (config) => {
    if (authToken) {
      setHeader(config, "Authorization", `${AUTH_SCHEME} ${authToken}`);
    }

    const isFormData = typeof FormData !== "undefined" && config.data instanceof FormData;
    if (isFormData) removeHeader(config, "Content-Type");

    const method = (config.method ?? "get").toLowerCase();
    const shouldAttachCsrf = !SAFE_METHODS.has(method) && (config.withCredentials ?? true);

    if (shouldAttachCsrf) {
      const cookieCsrf = getCookie("csrftoken");
      const tokenToUse = csrfToken ?? cookieCsrf;
      if (tokenToUse) setHeader(config, "X-CSRFToken", tokenToUse);
    }

    return config;
  },
  (error) => Promise.reject(error)
);

baseApi.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    if (error?.response?.status !== 401) return Promise.reject(error);

    const originalConfig =
      error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined;

    if (!originalConfig || originalConfig._retry || isRefreshRequest(originalConfig)) {
      return Promise.reject(error);
    }

    originalConfig._retry = true;

    const nextAccess = await refreshAccessToken();
    if (!nextAccess) return Promise.reject(error);

    setHeader(originalConfig, "Authorization", `${AUTH_SCHEME} ${nextAccess}`);

    const cookieCsrf = getCookie("csrftoken");
    const tokenToUse = csrfToken ?? cookieCsrf;
    if (tokenToUse) setHeader(originalConfig, "X-CSRFToken", tokenToUse);

    return baseApi(originalConfig);
  }
);
