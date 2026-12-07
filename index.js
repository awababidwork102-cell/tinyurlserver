import cors from "cors";
import express from "express";
import dotenv from "dotenv";
import { ConnectMongoDB } from "./utils/mongodb.js";
import URLRoutes from "./routes/urls.js";

import dns from "node:dns/promises";
dns.setServers(["1.1.1.1", "8.8.8.8"]);




dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

ConnectMongoDB();

app.use("/", URLRoutes);

app.listen(5050, () => {
  console.log("Server is running on port 5050");
});