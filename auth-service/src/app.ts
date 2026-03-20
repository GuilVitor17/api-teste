import 'dotenv/config'
import express from "express";
import cors from "cors";
import authRoutes from "./controllers/routes";

const app = express();

app.use(cors({
  origin: "*", 
}));

app.use(express.json());

console.log('JWT_SECRET:', process.env.JWT_SECRET)

app.use("/auth", authRoutes);

export default app;