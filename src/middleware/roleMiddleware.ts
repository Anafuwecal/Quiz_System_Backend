import { Request, Response, NextFunction } from "express";
import { UserRole } from "../models/User.js";

export const authorizeRoles = (...allowedRoles: UserRole[]) => {
  return (req: Request, res: Response, next: NextFunction): void => {
    if (!req.user || !allowedRoles.includes(req.user.role)) {
      res.status(403).json({
        success: false,
        message: "Forbidden: You do not have permission to perform this action",
      });
      return;
    }
    next();
  };
};