import type { Request, Response } from "express";
import { hashPas, responsePlate, signupSchema } from "../utils";
import { prisma } from "@repo/db/db";

export const signupService = async (req: Request, res: Response) => {
  try {
    const { success, data } = signupSchema.safeParse(req.body);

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

    if (existingUser) {
      return responsePlate({
        res,
        status: 409,
        success: false,
        error: "invalid inputs",
      });
    }

    const hash = await hashPas({ password });

    const user = await prisma.user.create({
      data: {
        username,
        password: hash,
      },
    });

    return responsePlate({
      res,
      status: 201,
      success: true,
      data: {
        message: "User created successfully",
        userId: user.id,
      },
    });
  } catch (e) {
    console.log("error in signupService ", e);

    return responsePlate({
      res,
      success: false,
      error: "Internal server error",
      status: 500,
    });
  }
};
