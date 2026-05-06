import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiError";

export const roleMiddleware = (roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      const error = apiErrors.unAuthorized("User not found");
      return res.status(error.status).json(error);
    }

    if (!roles.includes(req.user.role)) {
      const error = apiErrors.forbidden("Insufficient permissions (role error)");
      return res.status(error.status).json(error);
    }

    return next();
  };
};
