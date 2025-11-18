import express from "express";
import dotenv from "dotenv";
import morgan from "morgan";
import batteryRoutes from "./routes/batteryRoutes.js";
import { errorHandler } from "./middleware/errorHandler.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(morgan("tiny"));

app.get("/health", (_, res) => res.json({ status: "ok" }));

app.use("/api/battery", batteryRoutes);

app.use(errorHandler);

app.listen(process.env.PORT, () =>
  console.log(`Server running at http://localhost:${process.env.PORT}`)
);
