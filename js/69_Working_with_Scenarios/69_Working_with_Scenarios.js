// This script demonstrates loading configuration from a JSON file (or object).

const config = {
  "api_key": "your_api_key",
  "debug_mode": true,
  "settings": {
    "theme": "dark"
  }
};

console.log("API Key:", config.api_key);
console.log("Theme:", config.settings.theme);