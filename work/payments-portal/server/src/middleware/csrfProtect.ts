import { Request, Response, NextFunction } from "express";
import csrf from "csrf";

const tokens = new csrf();

export function csrfProtect(req: Request, res: Response, next: NextFunction) {
  const secret = req.cookies._csrfSecret as string | undefined;
  const token = (req.get("X-CSRF-Token") || "") as string;
  if (!secret || !tokens.verify(secret, token)) {
    return res.status(403).json({ error: "Invalid CSRF token" });
  }
  next();
}
