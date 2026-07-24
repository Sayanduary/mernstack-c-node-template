import winston from "winston";
import { Config } from "./env_config.js";

const logger = winston.createLogger({
    level: "info",
    defaultMeta: {
        service: "auth-service",
    },

    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json(),
    ),
    transports: [
        new winston.transports.File({
            filename: "logs/error.log",
            level: "error",
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            silent: false,
        }),
        new winston.transports.File({
            level: "info",
            filename: "logs/combined.log",
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            silent: false,
        }),
    ],
});

if (Config.NODE_ENV !== "production") {
    logger.add(
        new winston.transports.Console({
            format: winston.format.combine(
                winston.format.timestamp(),
                winston.format.json(),
            ),
            silent: false,
        }),
    );
}

export default logger;
