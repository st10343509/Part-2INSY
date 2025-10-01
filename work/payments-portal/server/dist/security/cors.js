"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.corsOptions = void 0;
const origin = process.env.CLIENT_ORIGIN || "https://127.0.0.1:5173";
exports.corsOptions = {
    origin,
    credentials: true,
    methods: ["GET", "POST", "OPTIONS"],
    allowedHeaders: ["Content-Type", "X-CSRF-Token"],
    maxAge: 86400,
};
