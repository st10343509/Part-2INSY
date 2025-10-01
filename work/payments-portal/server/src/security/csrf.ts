import { Router } from "express";
import csrf from "csrf";

const tokens = new csrf();
export const csrfRouter = Router();

csrfRouter.get("/csrf-token", (req, res) => {
  let secret = req.cookies._csrfSecret as string | undefined;
  if (!secret) {
    secret = tokens.secretSync();
    res.cookie("_csrfSecret", secret, {
      httpOnly: true, secure: true, sameSite: "strict", path: "/"
    });
  }
  const token = tokens.create(secret);
  res.json({ token });
});
