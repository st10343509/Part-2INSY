"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const inputValidation_1 = require("../middleware/inputValidation");
const whitelist_1 = require("../validation/whitelist");
const requireAuth_1 = require("../middleware/requireAuth");
const router = (0, express_1.Router)();
const paymentSchema = {
    beneficiaryName: { pattern: whitelist_1.patterns.name, required: true, max: 80 },
    beneficiaryAccount: { pattern: whitelist_1.patterns.account, required: true },
    beneficiaryBankSwift: { pattern: whitelist_1.patterns.swift, required: true },
    amount: { pattern: whitelist_1.patterns.amount, required: true },
    currency: { pattern: whitelist_1.patterns.currency, required: true },
    customerReference: { pattern: whitelist_1.patterns.reference, required: false, max: 40 },
    purpose: { pattern: whitelist_1.patterns.purpose, required: false, max: 80 },
};
// Keep your existing implementation; this is a demo response.
router.post("/", requireAuth_1.requireAuth, (0, inputValidation_1.validateBody)(paymentSchema), (req, res) => {
    const paymentId = "p_" + Math.random().toString(36).slice(2, 10);
    res.json({ ok: true, paymentId });
});
exports.default = router;
