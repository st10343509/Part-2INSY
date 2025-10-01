"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_controller_1 = require("./auth.controller");
const inputValidation_1 = require("../middleware/inputValidation");
const whitelist_1 = require("../validation/whitelist");
const rateLimit_1 = require("../security/rateLimit");
const router = (0, express_1.Router)();
const authSchema = {
    email: { pattern: whitelist_1.patterns.email, required: true, max: 254 },
    password: { pattern: whitelist_1.patterns.passwordAllowed, required: true, min: 12, max: 64 },
};
router.post("/register", (0, inputValidation_1.validateBody)(authSchema), auth_controller_1.register);
router.post("/login", rateLimit_1.loginLimiter, (0, inputValidation_1.validateBody)(authSchema), auth_controller_1.login);
router.post("/logout", auth_controller_1.logout);
exports.default = router;
