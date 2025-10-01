"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.patterns = void 0;
exports.patterns = {
    // very permissive but safe email pattern
    email: /^[A-Za-z0-9._%+\-]+@[A-Za-z0-9.\-]+\.[A-Za-z]{2,}$/,
    // 12-64 chars, only allowed safe set
    passwordAllowed: /^[A-Za-z0-9!@#$%^&*()_+\-=\[\]{}:'"\\|,.<>/?~`]{12,64}$/,
    // SA-style numeric account: 8-18 digits
    account: /^[0-9]{8,18}$/,
    // ISO 9362 SWIFT/BIC
    swift: /^[A-Za-z]{4}[A-Za-z]{2}[A-Za-z0-9]{2}([A-Za-z0-9]{3})?$/,
    // money with 2 decimals, up to 9 digits before decimal
    amount: /^(?:0|[1-9][0-9]{0,8})(\.[0-9]{2})$/,
    // currency 3 letters (allow ZAR and friends)
    currency: /^[A-Z]{3}$/,
    // simple names/labels
    name: /^[A-Za-z0-9 .,'\-]{1,80}$/,
    reference: /^[A-Za-z0-9 \-_.]{0,40}$/,
    purpose: /^[A-Za-z0-9 .,'\-]{0,80}$/,
};
