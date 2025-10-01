import type { CorsOptions } from "cors";

const origin = process.env.CLIENT_ORIGIN || "https://127.0.0.1:5173";

export const corsOptions: CorsOptions = {
  origin,
  credentials: true,
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type", "X-CSRF-Token"],
  maxAge: 86400,
};
