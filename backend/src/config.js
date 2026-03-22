const path = require("path");
const dotenv = require("dotenv");

dotenv.config({
  path: path.resolve(__dirname, "../../.env"),
});

const storageMode = process.env.STORAGE_MODE || "database";
const requiredEnvVars = ["PORT"];

if (storageMode !== "memory") {
  requiredEnvVars.push("DB_HOST", "DB_PORT", "DB_NAME", "DB_USER", "DB_PASSWORD");
}

const missingEnvVars = requiredEnvVars.filter((key) => !process.env[key]);

if (missingEnvVars.length > 0) {
  throw new Error(`Missing required environment variables: ${missingEnvVars.join(", ")}`);
}

module.exports = {
  port: Number(process.env.PORT),
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:3000",
  storageMode,
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
  },
};
