import { toNodeHandler } from "better-auth/node";
import dotenv from "dotenv";
import express from "express";
import auth from "./lib/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.all("/api/auth/{*any}", toNodeHandler(auth)); // For ExpressJS v4

app.use(express.json());

app.get("/", (req, res) => {
  res.send("Backend up n running!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}...`);
});
