import { NODE_ENV } from "../config/env.js";
import winston from "winston";

export const logLevels = {
  error: "error",
  warn: "warn",
  info: "info",
  http: "http",
  debug: "debug",
} as const;

const logger = winston.createLogger({
  level: NODE_ENV === "production" ? logLevels.info : logLevels.debug,

  format: winston.format.combine(
    winston.format.timestamp({
      format: "YYYY-MM-DD HH:mm:ss",
    }),
    winston.format.errors({ stack: true }),
    winston.format.printf(({ timestamp, level, message, stack }) => {
      return stack
        ? `${timestamp} [${level.toUpperCase()}]: ${stack}`
        : `${timestamp} [${level.toUpperCase()}]: ${message}`;
    }),
  ),

  transports: [
    // Console
    new winston.transports.Console(),

    // Errors only
    new winston.transports.File({
      filename: "logs/error.log",
      level: logLevels.error,
    }),

    // Info and above
    new winston.transports.File({
      filename: "logs/info.log",
      level: logLevels.info,
    }),

    // Everything
    new winston.transports.File({
      filename: "logs/combined.log",
    }),
  ],
});

export default logger;
