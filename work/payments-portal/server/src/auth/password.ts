import crypto from "crypto";

const PEPPER = process.env.PEPPER || "";

export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.randomBytes(16).toString("hex");
  const hash = crypto.pbkdf2Sync(password + PEPPER, salt, 310000, 32, "sha256").toString("hex");
  return `${salt}:${hash}`;
}

export async function verifyPassword(stored: string, password: string): Promise<boolean> {
  const [salt, hash] = stored.split(":");
  const test = crypto.pbkdf2Sync(password + PEPPER, salt, 310000, 32, "sha256").toString("hex");
  return crypto.timingSafeEqual(Buffer.from(hash, "hex"), Buffer.from(test, "hex"));
}
