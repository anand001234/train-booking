import "dotenv/config";
import service from "../../package.json" with { type: "json" };
const config = {
  SERVICE_NAME: service.name,
  PORT: Number(process.env.PORT) || 4001,
  NODE_ENV: process.env.NODE_ENV || "development",
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
  ALLOWED_ORIGINS: process.env.ALLOWED_ORIGINS,
};
export default config;
