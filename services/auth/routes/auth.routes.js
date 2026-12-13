import express from "express";
import { Signup, Signin, Signout, SendOtp, VerifyOtp, ResetPassword, GoogleAuth } from "../controllers/auth.controllers.js";
const authRoutes = express.Router();

authRoutes.post("/signup", Signup);
authRoutes.post("/signin", Signin);
authRoutes.get("/signout", Signout);
authRoutes.post("/send-otp", SendOtp);
authRoutes.post("/verify-otp", VerifyOtp);
authRoutes.post("/reset-password", ResetPassword);
authRoutes.post("/google-auth", GoogleAuth);


export default authRoutes;