"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const https_1 = __importDefault(require("https"));
const fs_1 = __importDefault(require("fs"));
const express_1 = __importDefault(require("express"));
const helmet_1 = __importDefault(require("helmet"));
const cors_1 = __importDefault(require("cors"));
const cookie_parser_1 = __importDefault(require("cookie-parser"));
const morgan_1 = __importDefault(require("morgan"));
const dotenv_1 = __importDefault(require("dotenv"));
const cors_2 = require("./security/cors");
const rateLimit_1 = __importDefault(require("./security/rateLimit"));
const csrf_1 = require("./security/csrf");
const errorHandler_1 = require("./middleware/errorHandler");
const auth_routes_1 = __importDefault(require("./auth/auth.routes"));
const payments_routes_1 = __importDefault(require("./payments/payments.routes"));
dotenv_1.default.config();
const app = (0, express_1.default)();
app.disable("x-powered-by");
app.use(express_1.default.json({ limit: "64kb" }));
app.use((0, cookie_parser_1.default)());
app.use((0, morgan_1.default)(process.env.NODE_ENV === "production" ? "combined" : "dev"));
app.use((0, helmet_1.default)({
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
}));
app.use((0, cors_1.default)(cors_2.corsOptions));
app.use(rateLimit_1.default);
app.use("/api/security", csrf_1.csrfRouter);
app.use("/api/auth", auth_routes_1.default);
app.use("/api/payments", payments_routes_1.default);
app.use(errorHandler_1.errorHandler);
const key = fs_1.default.readFileSync("./certs/tls.key");
const cert = fs_1.default.readFileSync("./certs/tls.crt");
const port = Number(process.env.PORT) || 8443;
const host = process.env.HOST ?? "127.0.0.1";
https_1.default.createServer({ key, cert, minVersion: "TLSv1.3" }, app).listen(port, host, () => {
    console.log(`HTTPS API listening on https://${host}:${port}`);
});
