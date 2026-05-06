import { NextFunction, Request, Response } from "express";
import { apiErrors } from "../utils/apiError";
import jwt from "jsonwebtoken";

declare module "express-serve-static-core" {
  interface Request {
    user?: any;
  }
}

const access_key = process.env.JWT_ACCESS_SECRET || "access-14";

export const authMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      const error = apiErrors.unAuthorized("Authorization required");
      return res.status(error.status).json(error);
    }

    const token = authHeader.split(" ")[1];

    if (!token) {
      const error = apiErrors.unAuthorized("Token not found");
      return res.status(error.status).json(error);
    }

    const decoded = jwt.verify(token, access_key);
    req.user = decoded;

    return next();
  } catch (error) {
    const err = apiErrors.unAuthorized("Token is invalid or has expired");
    return res.status(err.status).json(err);
  }
};
