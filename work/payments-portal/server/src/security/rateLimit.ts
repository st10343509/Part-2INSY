import type { RequestHandler } from "express";
import rateLimit from "express-rate-limit";
import slowDown from "express-slow-down";

// Global slow-down to make scraping/brute-force painful
const speedLimiter = slowDown({
  windowMs: 15 * 60 * 1000,
  delayAfter: 100, // requests per 15 min
  delayMs: 250,    // +250ms per request above delayAfter
});

// Global burst limiter
const globalLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 300, // per IP per minute
  standardHeaders: true,
  legacyHeaders: false,
});

// Specific login brute-force limiter (IP + ~user)
export const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 10, // attempts per 15 min
  standardHeaders: true,
  legacyHeaders: false,
  message: { error: "Too many login attempts, please try again later" },
});

const chain: RequestHandler[] = [speedLimiter, globalLimiter];
export default chain;
