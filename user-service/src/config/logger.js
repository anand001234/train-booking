import { createLogger, format, transports } from "winston";
import config from "./index.js";

const logger = createLogger({
  
  level: config.LOG_LEVEL || "info",
  defaultMeta: {
    service: config.SERVICE_NAME,
  },
  format: format.combine(
    format.timestamp(),
    format.printf(({ level, message, timestamp, service }) => {
      return `[${timestamp}] [${level}] [${service}]: ${message}`;
    }),
  ),
  transports: [new transports.Console()],
  
});

export default logger;