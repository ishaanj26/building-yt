import type { RequestHandler } from "express";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing from your .env file");
}

declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export function createAuthToken(userId: string): string {
  return jwt.sign({ userId }, JWT_SECRET);
}

export const requireAuth: RequestHandler = (req, res, next) => {
  const authorization = req.headers.authorization;
  if (!authorization?.startsWith("Bearer ")) {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  let payload: string | jwt.JwtPayload;
  try {
    payload = jwt.verify(authorization.slice(7), JWT_SECRET);
  } catch {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  if (typeof payload === "string" || typeof payload.userId !== "string") {
    res.status(401).json({ error: "Unauthorized" });
    return;
  }

  req.userId = payload.userId;
  next();
};
