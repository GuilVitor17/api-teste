import 'dotenv/config'
import express from "express";
import cors from "cors";
import authRoutes from "./controllers/routes";

const app = express();

app.use(cors({
  origin: "*",
}));

app.use(express.json());

app.use("/auth", authRoutes);

const port = 3000;

app.listen(port, () => {
  console.log('Server rodando na porta', port);
});