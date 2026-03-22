const cors = require("cors");
const express = require("express");
const config = require("./config");
const peopleRoutes = require("./routes/people");
const { sendError } = require("./errors");

const app = express();

app.use(
  cors({
    origin: config.frontendOrigin,
  })
);
app.use(express.json());

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api", peopleRoutes);

app.use((_req, res) => {
  return sendError(res, "ENDPOINT_NOT_FOUND");
});

app.use((error, _req, res, _next) => {
  if (error instanceof SyntaxError && error.status === 400 && "body" in error) {
    return sendError(res, "INVALID_JSON");
  }

  console.error("Unhandled application error:", error);
  return sendError(res, "INTERNAL_SERVER_ERROR");
});

module.exports = app;
