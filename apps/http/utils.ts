import z, { ZodError } from "zod";
import type { Response } from "express";
import { verify, sign } from "jsonwebtoken";
import { compare, hash } from "bcryptjs";

export interface JwtType {
  userId: string;
  username: string;
}

export const verifyToken = ({ token }: { token: string }): JwtType => {
  return verify(token, process.env.JWT_SECRET!) as JwtType;
};

export const generateToken = (input: JwtType) => {
  return sign(input, process.env.JWT_SECRET!);
};

export const responsePlate = ({
  res,
  success,
  error,
  data,
  status,
}: {
  res: Response;
  success: boolean;
  error?: any;
  data?: any;
  status: number;
}) => {
  return res.status(status).json({
    data,
    error,
    success,
  });
};

export const zodErrorMessage = ({ error }: { error: ZodError }) => {
  return error.issues
    .map((er) => `${er.path.join(".")}: ${er.message}`)
    .join(", ");
};

export const hashPas = async ({ password }: { password: string }) => {
  return await hash(password, 4);
};

export const comparPas = async ({ lst, old }: { lst: string; old: string }) => {
  return await compare(lst, old);
};

export const signupSchema = z.object({
  username: z.string(),
  password: z.string(),
});

export const loginSchema = z.object({
  username: z.string(),
  password: z.string(),
});
