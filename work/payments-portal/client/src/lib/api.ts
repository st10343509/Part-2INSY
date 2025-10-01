export const API_BASE: string =
  (import.meta.env.VITE_API_URL as string) || "https://127.0.0.1:8443";

async function getCsrfToken(): Promise<string> {
  const res = await fetch(`${API_BASE}/api/security/csrf-token`, {
    credentials: "include",
  });
  if (!res.ok) throw new Error(await res.text().catch(() => "Failed CSRF"));
  const data = await res.json();
  return data.token as string;
}

export async function register(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/auth/register`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any).error || "Request failed");
  return data as { ok: boolean };
}

export async function login(email: string, password: string) {
  const res = await fetch(`${API_BASE}/api/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    credentials: "include",
    body: JSON.stringify({ email, password }),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any).error || "Request failed");
  return data as { ok: boolean };
}

export type PaymentInput = {
  beneficiaryName: string;
  beneficiaryAccount: string;
  beneficiaryBankSwift: string;
  amount: string;
  currency: string;
  customerReference: string;
  purpose: string;
};

export type PaymentResponse = { ok: true; paymentId: string } | { ok: boolean };

export async function createPayment(payload: PaymentInput): Promise<PaymentResponse> {
  const token = await getCsrfToken();
  const res = await fetch(`${API_BASE}/api/payments`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": token,
    },
    credentials: "include",
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error((data as any).error || "Request failed");
  return data as PaymentResponse;
}
