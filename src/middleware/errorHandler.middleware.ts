import { NextFunction, Request, Response } from "express";

export const errorHandler = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  if (err.status && err.message) {
    return res.status(err.status).json({
      message: err.message,
    });
  }
  
  console.error("Internal Error:", err);
  res.status(500).json({
    message: "Internal server error",
    error: err.message || "Белгисиз ката",
  });
};
