import express from "express";
import helmet from "helmet";
import cors from "cors";
import path from "node:path";
import { env } from "./config/env.js";
import routes from "./modules/index.js";
import { notFound } from "./middleware/notFound.middleware.js";
import { errorHandler } from "./middleware/error-handlers/error.middleware.js";

const app = express();

app.use(helmet({ crossOriginResourcePolicy: { policy: "cross-origin" } })); // lets the portal load /uploads images
app.use(cors({ origin: env.CORS_ORIGINS.split(","), credentials: true }));
app.use(express.json({ limit: "1mb" }));
app.use("/uploads", express.static(path.resolve("uploads")));

app.use(routes);
app.use(notFound);
app.use(errorHandler);

export default app;
