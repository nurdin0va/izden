import { NextFunction, Request, Response } from "express";
import { ZodSchema, ZodError } from "zod";
import { apiErrors } from "../utils/apiError";

export const validateRequest = (schema: ZodSchema) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      console.log("Validating request body for path:", req.path, req.body);
      await schema.parseAsync(req.body);
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        const message = error.issues.map((issue) => issue.message).join(", ");
        return next(apiErrors.badRequest(message));
      }
      next(error);
    }
  };
};
