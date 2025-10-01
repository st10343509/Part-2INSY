"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.loginLimiter = void 0;
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
const express_slow_down_1 = __importDefault(require("express-slow-down"));
// Global slow-down to make scraping/brute-force painful
const speedLimiter = (0, express_slow_down_1.default)({
    windowMs: 15 * 60 * 1000,
    delayAfter: 100, // requests per 15 min
    delayMs: 250, // +250ms per request above delayAfter
});
// Global burst limiter
const globalLimiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 1000,
    max: 300, // per IP per minute
    standardHeaders: true,
    legacyHeaders: false,
});
// Specific login brute-force limiter (IP + ~user)
exports.loginLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    max: 10, // attempts per 15 min
    standardHeaders: true,
    legacyHeaders: false,
    message: { error: "Too many login attempts, please try again later" },
});
const chain = [speedLimiter, globalLimiter];
exports.default = chain;
