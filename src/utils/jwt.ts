import jwt from "jsonwebtoken";
import { Response } from "express";
import { UserRole } from "../models/User.js";

export interface JwtPayload {
  userId: string;
  role: UserRole;
}

export const generateTokenAndSetCookie = (
  res: Response,
  payload: JwtPayload
): string => {
  const secret = process.env.JWT_SECRET as string;
  const expiresIn = (process.env.JWT_EXPIRES_IN || "7d") as jwt.SignOptions["expiresIn"];

  const token = jwt.sign(payload, secret, { expiresIn });

  res.cookie("jwt", token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
  });

  return token;
};