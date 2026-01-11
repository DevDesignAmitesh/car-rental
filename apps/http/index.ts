import express from "express";
import cors from "cors";
import { signupService } from "./service/signup";
import { loginService } from "./service/login";

export const app = express();

app.use(cors());
app.use(express.json());

app.post("/auth/signup", signupService);
app.post("/auth/login", loginService);
