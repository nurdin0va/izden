import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import authRouter from "./routes/auth.route";
import { errorHandler } from "./middleware/errorHandler.middleware";
import { logger } from "./middleware/logger.middleware";
import path from "path";

const createApi = () => {
  const app = express();
  
  app.use(
    cors({
      origin: true,
      credentials: true,
    }),
  );

  app.use(express.json());
  app.use(cookieParser());
  
  const uploadsPath = path.resolve("src/uploads");
  app.use("/uploads", express.static(uploadsPath));
  
  app.use(logger);

  app.use("/api/auth", authRouter);
  app.use(errorHandler);
  
  return app;
};

export default createApi;
