import { Router } from "express";
import { register, login, logout } from "./auth.controller";
import { validateBody } from "../middleware/inputValidation";
import { patterns } from "../validation/whitelist";
import { loginLimiter } from "../security/rateLimit";

const router = Router();

const authSchema = {
  email: { pattern: patterns.email, required: true, max: 254 },
  password: { pattern: patterns.passwordAllowed, required: true, min: 12, max: 64 },
} as const;

router.post("/register", validateBody(authSchema), register);
router.post("/login", loginLimiter, validateBody(authSchema), login);
router.post("/logout", logout);

export default router;
