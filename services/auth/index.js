import express from "express";
import dotenv from "dotenv";
dotenv.config();
import conectDB from "./config/db.js";
import authRoutes from "./routes/auth.routes.js";

const port = process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use("/api/auth", authRoutes);


app.listen(port, () => {
    conectDB();
    console.log(`server run on ${port}`);
})