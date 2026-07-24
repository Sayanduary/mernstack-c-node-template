import { Config } from "./config/env_config.js";
import app from "./app.js";
import logger from "./config/logger.js";

const startServer = () => {
    const PORT = Config.PORT;
    try {
        app.listen(PORT, () => {
            logger.warn("testing warninng");
            logger.info("Listening on PORT", { port: PORT });
        });
    } catch (error) {
        // eslint-disable-next-line no-console
        console.log(error);
        process.exit(1);
    }
};

startServer();
