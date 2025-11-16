# This script demonstrates creating a simple logging setup.
import logging

logging.basicConfig(level=logging.INFO, format='%(asctime)s - %(levelname)s - %(message)s')

logging.info("This is an info message.")
logging.warning("This is a warning message.")
