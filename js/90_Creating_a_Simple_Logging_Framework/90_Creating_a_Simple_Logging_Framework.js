// This script demonstrates a simple logging framework.

class Logger {
  log(message) {
    console.log(`[INFO] ${message}`);
  }
  warn(message) {
    console.warn(`[WARN] ${message}`);
  }
  error(message) {
    console.error(`[ERROR] ${message}`);
  }
}

const logger = new Logger();
logger.log("This is an info message.");
logger.warn("This is a warning message.");