const app = require("./app");
const config = require("./config");
const { waitForDatabase } = require("./db");

async function startServer() {
  try {
    await waitForDatabase();

    app.listen(config.port, () => {
      console.log(`Backend server is running on port ${config.port}`);
    });
  } catch (error) {
    console.error("Unable to start server:", error);
    process.exit(1);
  }
}

startServer();
