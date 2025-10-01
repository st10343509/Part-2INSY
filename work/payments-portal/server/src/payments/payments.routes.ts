import { Router } from "express";
import { validateBody } from "../middleware/inputValidation";
import { patterns } from "../validation/whitelist";
import { requireAuth } from "../middleware/requireAuth";

const router = Router();

const paymentSchema = {
  beneficiaryName:       { pattern: patterns.name,     required: true,  max: 80 },
  beneficiaryAccount:    { pattern: patterns.account,  required: true },
  beneficiaryBankSwift:  { pattern: patterns.swift,    required: true },
  amount:                { pattern: patterns.amount,   required: true },
  currency:              { pattern: patterns.currency, required: true },
  customerReference:     { pattern: patterns.reference, required: false, max: 40 },
  purpose:               { pattern: patterns.purpose,   required: false, max: 80 },
} as const;

// Keep your existing implementation; this is a demo response.
router.post("/", requireAuth, validateBody(paymentSchema), (req, res) => {
  const paymentId = "p_" + Math.random().toString(36).slice(2, 10);
  res.json({ ok: true, paymentId });
});

export default router;
