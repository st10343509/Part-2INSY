"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.hashPassword = hashPassword;
exports.verifyPassword = verifyPassword;
const crypto_1 = __importDefault(require("crypto"));
const PEPPER = process.env.PEPPER || "";
async function hashPassword(password) {
    const salt = crypto_1.default.randomBytes(16).toString("hex");
    const hash = crypto_1.default.pbkdf2Sync(password + PEPPER, salt, 310000, 32, "sha256").toString("hex");
    return `${salt}:${hash}`;
}
async function verifyPassword(stored, password) {
    const [salt, hash] = stored.split(":");
    const test = crypto_1.default.pbkdf2Sync(password + PEPPER, salt, 310000, 32, "sha256").toString("hex");
    return crypto_1.default.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(test, "hex"));
}
