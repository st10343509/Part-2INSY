"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.register = register;
exports.login = login;
exports.logout = logout;
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config();
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const crypto_1 = __importDefault(require("crypto"));
const password_1 = require("./password");
const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET)
    throw new Error("JWT_SECRET is not set. Please set it in server/.env");
const users = new Map();
function setAuthCookie(res, token) {
    res.cookie("session", token, {
        httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 1000 * 60 * 15
    });
}
async function register(req, res) {
    const { email, password } = req.body;
    if (users.has(email))
        return res.status(409).json({ error: "User exists" });
    const passwordHash = await (0, password_1.hashPassword)(password);
    const user = { id: crypto_1.default.randomUUID(), email, passwordHash };
    users.set(email, user);
    res.status(201).json({ ok: true });
}
async function login(req, res) {
    const { email, password } = req.body;
    const user = users.get(email);
    if (!user)
        return res.status(401).json({ error: "Invalid credentials" });
    const ok = await (0, password_1.verifyPassword)(user.passwordHash, password);
    if (!ok)
        return res.status(401).json({ error: "Invalid credentials" });
    const token = jsonwebtoken_1.default.sign({ sub: user.id }, JWT_SECRET, { algorithm: "HS256", expiresIn: "15m" });
    setAuthCookie(res, token);
    res.json({ ok: true });
}
async function logout(_req, res) {
    res.clearCookie("session", { path: "/" });
    res.json({ ok: true });
}
