"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.csrfRouter = void 0;
const express_1 = require("express");
const csrf_1 = __importDefault(require("csrf"));
const tokens = new csrf_1.default();
exports.csrfRouter = (0, express_1.Router)();
exports.csrfRouter.get("/csrf-token", (req, res) => {
    let secret = req.cookies._csrfSecret;
    if (!secret) {
        secret = tokens.secretSync();
        res.cookie("_csrfSecret", secret, {
            httpOnly: true, secure: true, sameSite: "strict", path: "/"
        });
    }
    const token = tokens.create(secret);
    res.json({ token });
});
