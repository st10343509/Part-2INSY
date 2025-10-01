import { z } from "zod";

export const paymentCreateSchema = z.object({
  beneficiaryName: z.string().min(2).max(80).regex(/^[A-Za-z ,.'-]+$/),
  beneficiaryAccount: z.string().regex(/^\d{10,20}$/),
  beneficiaryBankSwift: z.string().regex(/^[A-Z0-9]{8}(?:[A-Z0-9]{3})?$/),
  amount: z.string().regex(/^(?:0|[1-9]\d{0,8})(?:\.\d{2})$/),
  currency: z.enum(["ZAR", "USD", "EUR", "GBP"]),
  customerReference: z.string().min(3).max(30).regex(/^[A-Z0-9-]+$/),
  purpose: z.string().min(3).max(120).regex(/^[A-Za-z0-9 .,'-]+$/)
});
