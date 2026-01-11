import type { Request, Response } from "express";
import {
  comparPas,
  generateToken,
  loginSchema,
  responsePlate,
  signupSchema,
} from "../utils";
import { prisma } from "@repo/db/db";

export const loginService = async (req: Request, res: Response) => {
  try {
    const { success, data } = loginSchema.safeParse(req.body);

    if (!success) {
      return responsePlate({
        res,
        status: 400,
        error: "invalid inputs",
        success: false,
      });
    }

    const { username, password } = data;

    const existingUser = await prisma.user.findFirst({
      where: {
        username,
      },
    });

    if (!existingUser) {
      return responsePlate({
        res,
        status: 401,
        success: false,
        error: "user does not exist",
      });
    }

    const isPasswordRight = await comparPas({
      lst: password,
      old: existingUser.password,
    });

    if (!isPasswordRight) {
      return responsePlate({
        res,
        status: 401,
        success: false,
        error: "incorrect password",
      });
    }

    const token = generateToken({
      userId: existingUser.id,
      username: existingUser.username,
    });

    return responsePlate({
      res,
      status: 200,
      success: true,
      data: {
        message: "Login successful",
        token,
      },
    });
  } catch (e) {
    console.log("error in loginService ", e);

    return responsePlate({
      res,
      success: false,
      error: "Internal server error",
      status: 500,
    });
  }
};
