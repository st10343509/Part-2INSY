import { useState } from "react";
import { createPayment, type PaymentInput } from "../lib/api";

export default function Payment() {
  const [form, setForm] = useState<PaymentInput>({
    beneficiaryName: "",
    beneficiaryAccount: "",
    beneficiaryBankSwift: "",
    amount: "",
    currency: "ZAR",
    customerReference: "",
    purpose: "",
  });
  const [msg, setMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setMsg(null);
    try {
      const res = await createPayment(form);
      const id = "paymentId" in res ? res.paymentId : "ok";
      setMsg(`Payment created ✅ ID: ${id}`);
    } catch (err: any) {
      setMsg(err?.message || "Payment failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1>Create Payment</h1>
      <form onSubmit={onSubmit} style={{ display: "grid", gap: 12, maxWidth: 420 }}>
        <label>Beneficiary Name
          <input name="beneficiaryName" value={form.beneficiaryName} onChange={onChange} required />
        </label>
        <label>Beneficiary Account
          <input name="beneficiaryAccount" value={form.beneficiaryAccount} onChange={onChange} required />
        </label>
        <label>Beneficiary Bank SWIFT
          <input name="beneficiaryBankSwift" value={form.beneficiaryBankSwift} onChange={onChange} required />
        </label>
        <label>Amount
          <input name="amount" value={form.amount} onChange={onChange} required />
        </label>
        <label>Currency
          <input name="currency" value={form.currency} onChange={onChange} required />
        </label>
        <label>Customer Reference
          <input name="customerReference" value={form.customerReference} onChange={onChange} />
        </label>
        <label>Purpose
          <input name="purpose" value={form.purpose} onChange={onChange} />
        </label>
        <button disabled={loading}>{loading ? "…" : "Submit Payment"}</button>
      </form>
      {msg && <p>{msg}</p>}
    </div>
  );
}
