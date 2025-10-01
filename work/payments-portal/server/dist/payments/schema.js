"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.paymentCreateSchema = void 0;
const zod_1 = require("zod");
exports.paymentCreateSchema = zod_1.z.object({
    beneficiaryName: zod_1.z.string().min(2).max(80).regex(/^[A-Za-z ,.'-]+$/),
    beneficiaryAccount: zod_1.z.string().regex(/^\d{10,20}$/),
    beneficiaryBankSwift: zod_1.z.string().regex(/^[A-Z0-9]{8}(?:[A-Z0-9]{3})?$/),
    amount: zod_1.z.string().regex(/^(?:0|[1-9]\d{0,8})(?:\.\d{2})$/),
    currency: zod_1.z.enum(["ZAR", "USD", "EUR", "GBP"]),
    customerReference: zod_1.z.string().min(3).max(30).regex(/^[A-Z0-9-]+$/),
    purpose: zod_1.z.string().min(3).max(120).regex(/^[A-Za-z0-9 .,'-]+$/)
});
