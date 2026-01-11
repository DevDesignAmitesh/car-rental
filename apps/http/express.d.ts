import type { JwtType } from "./utils";

declare global {
  namespace Express {
    interface Request {
      user: JwtType;
    }
  }
}
