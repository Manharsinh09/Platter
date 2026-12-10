import express from "express";
import { Signup, Signin, Signout } from "../controllers/auth.controllers.js";
const authRoutes = express.Router();

authRoutes.post("/signup", Signup);
authRoutes.post("/signin", Signin);
authRoutes.get("/signout", Signout);

export default authRoutes;