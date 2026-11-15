const DEFAULT_BASE = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
const ENV = typeof import.meta !== "undefined" ? import.meta.env ?? {} : {};
const BASE_URL = (ENV.VITE_API_URL || DEFAULT_BASE).replace(/\/$/, "") + "/api";

const ERROR_MESSAGE_MAP = {
  VALIDATION_ERROR: "Please check your details and try again.",
  UNAUTHENTICATED: "Please log in to continue.",
  INVALID_CREDENTIALS: "Invalid phone or password.",
  NOT_FOUND: "The requested item could not be found.",
  CONFLICT: "This phone number is already registered.",
  INSUFFICIENT_FUNDS: "Your wallet balance is not enough for this action.",
  RATE_LIMITED: "Too many requests. Please wait a moment and try again.",
  UNSUPPORTED_MEDIA_TYPE: "The request format is invalid.",
  INTERNAL: "Something went wrong. Please try again later.",
  NETWORK_ERROR: "Unable to reach the server. Please try again later.",
};

export function toAppError(error = {}) {
  const code = String(error.code || "").toUpperCase();
  const explicitMessage = typeof error.message === "string" ? error.message.trim() : "";
  const message = explicitMessage || ERROR_MESSAGE_MAP[code] || "Something went wrong";

  const appError = new Error(message);
  appError.code = code || "UNKNOWN_ERROR";
  appError.status = Number(error.status) || 500;
  return appError;
}

async function request(path, options = {}) {
  const { headers: customHeaders = {}, ...restOptions } = options;

  try {
    const response = await fetch(`${BASE_URL}${path}`, {
      credentials: "include",
      ...restOptions,
      headers: {
        "Content-Type": "application/json",
        ...customHeaders,
      },
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      const error = data?.error ?? {};
      throw toAppError({ ...error, status: response.status });
    }

    return data;
  } catch (error) {
    if (error instanceof Error && error.name === "Error" && !error.code) {
      throw toAppError({ code: "NETWORK_ERROR", message: error.message });
    }

    throw error;
  }
}

export async function register(name, phone, password) {
  const normalizedName = String(name ?? "").trim();
  const normalizedPhone = String(phone ?? "").trim();

  return request("/auth/register", {
    method: "POST",
    body: JSON.stringify({ name: normalizedName, phone: normalizedPhone, password }),
  });
}

export async function login(phone, password, rememberMe = false) {
  const normalizedPhone = String(phone ?? "").trim();

  return request("/auth/login", {
    method: "POST",
    body: JSON.stringify({ phone: normalizedPhone, password, rememberMe }),
  });
}

export async function getMe() {
  return request("/auth/me", { method: "GET" });
}

export async function refreshSession() {
  return request("/auth/refresh", { method: "POST" });
}

export async function getStations() {
  return request("/stations", { method: "GET" });
}

export async function getWallet() {
  return request("/wallet", { method: "GET" });
}

export async function topupWallet(amount) {
  return request("/wallet/topup", {
    method: "POST",
    headers: { "Idempotency-Key": crypto.randomUUID() },
    body: JSON.stringify({ amount }),
  });
}

export async function payAtStation(stationId, amount) {
  return request(`/stations/${stationId}/pay`, {
    method: "POST",
    headers: { "Idempotency-Key": crypto.randomUUID() },
    body: JSON.stringify({ amount }),
  });
}

export async function getTransactions() {
  return request("/transactions", { method: "GET" });
}

export async function logout() {
  return request("/auth/logout", { method: "POST" });
}
