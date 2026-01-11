import type { NextFunction, Request, Response } from "express";
import { responsePlate, verifyToken } from "../utils";

export const commonMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers.authorization;

    if (!token) {
      return responsePlate({
        res,
        status: 401,
        error: "Authorization header missing",
        success: false,
      });
    }

    const bearerToken = token.split("Bearer ")[1];

    if (!bearerToken) {
      return responsePlate({
        res,
        status: 401,
        error: "Token missing after Bearer",
        success: false,
      });
    }

    const decoded = verifyToken({ token: bearerToken });

    req.user = decoded;
  } catch (e) {
    console.log("error in common middleware ", e);
    return responsePlate({
      res,
      status: 401,
      error: "Token invalid",
      success: false,
    });
  }
};
