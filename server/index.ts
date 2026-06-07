import { toNodeHandler } from "better-auth/node";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import auth from "./lib/auth.js";

dotenv.config();

const app = express();
app.use(
  cors({
    origin: "*",
  }),
);
const PORT = process.env.PORT || 5000;

app.all("/api/auth/{*any}", toNodeHandler(auth)); // For ExpressJS v4

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend up n running!");
});

app.get("/ping", (_req, res) => {
  res.status(200).json({ message: "Pong!" });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});
