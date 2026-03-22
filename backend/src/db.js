const { Pool } = require("pg");
const config = require("./config");

const pool = config.storageMode === "database" ? new Pool(config.db) : null;

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDatabase(maxRetries = 10, delayMs = 3000) {
  if (config.storageMode !== "database") {
    console.log("Running in memory storage mode.");
    return;
  }

  for (let attempt = 1; attempt <= maxRetries; attempt += 1) {
    try {
      await pool.query("SELECT 1");
      console.log("Database connection established.");
      return;
    } catch (error) {
      if (attempt === maxRetries) {
        throw error;
      }

      console.warn(
        `Database connection failed (attempt ${attempt}/${maxRetries}). Retrying in ${delayMs}ms...`
      );
      await sleep(delayMs);
    }
  }
}

module.exports = {
  pool,
  query: (text, params) => {
    if (!pool) {
      throw new Error("Database queries are not available in memory mode.");
    }

    return pool.query(text, params);
  },
  waitForDatabase,
};
