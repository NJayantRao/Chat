import { toNodeHandler } from "better-auth/node";
import dotenv from "dotenv";
import express from "express";
import cors from "cors";
import auth from "./lib/auth.js";

dotenv.config();

const app = express();
const allowedOrigins = [
  "http://localhost:8081",
  "http://192.168.137.1:8081",
  "http://localhost:19006",
  "http://192.168.137.1:19006",
  "http://localhost:19007",
  "http://192.168.137.1:19007",
];

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, origin);
      } else {
        callback(new Error("Not allowed by CORS"));
      }
    },
    credentials: true,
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
