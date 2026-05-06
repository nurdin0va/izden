import { NextFunction, Request, Response } from "express";
import {
  loginService,
  logOutService,
  refreshService,
  registerService,
} from "../services/auth.service";

export const registerController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, name, surname, password, ...extra } = req.body;
    const avatar = req.file ? `/uploads/${req.file.filename}` : "";
    const user = await registerService(email, password, name, surname, avatar, extra);

    res.status(201).json({
      message: "User registered successfully.",
      user,
    });
  } catch (error) {
    next(error);
  }
};

export const loginController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const { email, password } = req.body;

    const { user, accessToken, refreshToken } = await loginService(
      email,
      password,
    );
    
    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      maxAge: 7 * 24 * 60 * 60 * 1000 
    });

    res.status(200).json({
      message: "Login successful",
      user,
      accessToken,
    });
  } catch (error) {
    next(error);
  }
};

export const refreshController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies?.refreshToken || req.body.refreshToken;
    const result = await refreshService(refreshToken);
    
    res.status(200).json({
      message: "Token refreshed",
      accessToken: result.accessToken,
    });
  } catch (error) {
    next(error);
  }
};

export const logOutController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    const refreshToken = req.cookies?.refreshToken || req.body.refreshToken;
    const email = await logOutService(refreshToken);
    
    res.clearCookie("refreshToken");
    res.status(202).json({
      message: "You have logged out",
      email,
    });
  } catch (error) {
    next(error);
  }
};

export const profileController = async (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  try {
    res.status(200).json({
      user: req.user
    });
  } catch (error) {
    next(error);
  }
};
