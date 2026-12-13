import express from "express";
import dotenv from "dotenv";
dotenv.config();
import conectDB from "./config/db.js";
import cors from "cors";
import authRoutes from "./routes/auth.routes.js";
import userRouter from "./routes/user.routes.js";
import cookieParser from "cookie-parser";

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use(cookieParser());

app.use(cors(
    {
        credentials: true,
        origin: [
            "http://localhost:5173"
        ]
    }

))

app.use("/api/auth", authRoutes);
app.use("/api/user", userRouter);
app.listen(port, () => {
    conectDB();
    console.log(`server run on ${port}`);
})