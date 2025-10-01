import https from "https";
import fs from "fs";
import express from "express";
import helmet from "helmet";
import cors from "cors";
import cookieParser from "cookie-parser";
import morgan from "morgan";
import dotenv from "dotenv";

import { corsOptions } from "./security/cors";
import rateLimiter from "./security/rateLimit";
import { csrfRouter } from "./security/csrf";
import { errorHandler } from "./middleware/errorHandler";

import authRouter from "./auth/auth.routes";
import paymentsRouter from "./payments/payments.routes";

dotenv.config();

const app = express();
app.disable("x-powered-by");

app.use(express.json({ limit: "64kb" }));
app.use(cookieParser());
app.use(morgan(process.env.NODE_ENV === "production" ? "combined" : "dev"));

app.use(
  helmet({
    hsts: { maxAge: 31536000, includeSubDomains: true, preload: true },
    referrerPolicy: { policy: "no-referrer" },
    crossOriginResourcePolicy: { policy: "same-site" },
    contentSecurityPolicy: {
      useDefaults: true,
      directives: {
        "default-src": ["'self'"],
        "connect-src": ["'self'", process.env.CLIENT_ORIGIN ?? ""]
      }
    }
  })
);

app.use(cors(corsOptions));
app.use(rateLimiter);

app.use("/api/security", csrfRouter);
app.use("/api/auth", authRouter);
app.use("/api/payments", paymentsRouter);

app.use(errorHandler);

const key = fs.readFileSync("./certs/tls.key");
const cert = fs.readFileSync("./certs/tls.crt");

const port = Number(process.env.PORT) || 8443;
const host = process.env.HOST ?? "127.0.0.1";

https.createServer({ key, cert, minVersion: "TLSv1.3" }, app).listen(port, host, () => {
  console.log(`HTTPS API listening on https://${host}:${port}`);
});
