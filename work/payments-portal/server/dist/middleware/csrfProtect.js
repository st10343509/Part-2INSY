"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.csrfProtect = csrfProtect;
const csrf_1 = __importDefault(require("csrf"));
const tokens = new csrf_1.default();
function csrfProtect(req, res, next) {
    const secret = req.cookies._csrfSecret;
    const token = (req.get("X-CSRF-Token") || "");
    if (!secret || !tokens.verify(secret, token)) {
        return res.status(403).json({ error: "Invalid CSRF token" });
    }
    next();
}
