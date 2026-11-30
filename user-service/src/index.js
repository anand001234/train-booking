import express from "express";
import cookieParser from "cookie-parser";
import helmet from "helmet";
import config from "./config/index.js";
import corsMiddleware from "./middlewares/cors.middleware.js";
import errorHandler from "./middlewares/error.middleware.js";
import logger from "./config/logger.js";
const app = express();

app.use(corsMiddleware);
app.use(
  helmet({
    crossOriginOpenerPolicy: false,
    crossOriginEmbedderPolicy: false,
  }),
);
app.use(
  express.json({
    limit: "16kb",
    inflate: true,
  }),
);
app.use(cookieParser());

app.get("/", (_req, res) => {
  res.send("Welcome from index.js of user-service");
});
app.get("/health", (_req, res) => {
  res.status(200).json({ message: "OK" });
});
app.use(errorHandler);

const startServer = async () => {
  try {
    const server = app.listen(config.PORT, () => {
      logger.info(
        `${config.SERVICE_NAME} is running on http://localhost:${config.PORT}`,
      );
    });
  } catch (error) {
    logger.error("Failed to Start Server", error);
    process.exit(1);
  }
};
startServer();
