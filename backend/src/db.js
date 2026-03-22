const { Pool } = require("pg");
const config = require("./config");

const pool = new Pool(config.db);

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function waitForDatabase(maxRetries = 10, delayMs = 3000) {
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
  query: (text, params) => pool.query(text, params),
  waitForDatabase,
};

