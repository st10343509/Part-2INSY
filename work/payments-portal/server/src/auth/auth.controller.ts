import dotenv from "dotenv";
dotenv.config();

import type { Request, Response } from "express";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { hashPassword, verifyPassword } from "./password";

const JWT_SECRET = process.env.JWT_SECRET as string;
if (!JWT_SECRET) throw new Error("JWT_SECRET is not set. Please set it in server/.env");

const users = new Map<string, { id: string; email: string; passwordHash: string }>();

function setAuthCookie(res: Response, token: string) {
  res.cookie("session", token, {
    httpOnly: true, secure: true, sameSite: "strict", path: "/", maxAge: 1000 * 60 * 15
  });
}

export async function register(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };
  if (users.has(email)) return res.status(409).json({ error: "User exists" });

  const passwordHash = await hashPassword(password);
  const user = { id: crypto.randomUUID(), email, passwordHash };
  users.set(email, user);
  res.status(201).json({ ok: true });
}

export async function login(req: Request, res: Response) {
  const { email, password } = req.body as { email: string; password: string };
  const user = users.get(email);
  if (!user) return res.status(401).json({ error: "Invalid credentials" });

  const ok = await verifyPassword(user.passwordHash, password);
  if (!ok) return res.status(401).json({ error: "Invalid credentials" });

  const token = jwt.sign({ sub: user.id }, JWT_SECRET, { algorithm: "HS256", expiresIn: "15m" });
  setAuthCookie(res, token);
  res.json({ ok: true });
}

export async function logout(_req: Request, res: Response) {
  res.clearCookie("session", { path: "/" });
  res.json({ ok: true });
}
