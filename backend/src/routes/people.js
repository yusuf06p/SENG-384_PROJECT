const express = require("express");
const db = require("../db");
const { sendError } = require("../errors");
const { normalizePersonInput, validateId, validatePersonInput } = require("../validation");

const router = express.Router();

router.get("/people", async (_req, res) => {
  try {
    const result = await db.query(
      "SELECT id, full_name, email FROM people ORDER BY id ASC"
    );

    return res.json(result.rows);
  } catch (error) {
    console.error("Failed to fetch people:", error);
    return sendError(res, "INTERNAL_SERVER_ERROR");
  }
});

router.get("/people/:id", async (req, res) => {
  const idValidation = validateId(req.params.id);

  if (!idValidation.valid) {
    return sendError(res, idValidation.error);
  }

  try {
    const result = await db.query(
      "SELECT id, full_name, email FROM people WHERE id = $1",
      [idValidation.id]
    );

    if (result.rowCount === 0) {
      return sendError(res, "PERSON_NOT_FOUND");
    }

    return res.json(result.rows[0]);
  } catch (error) {
    console.error("Failed to fetch person:", error);
    return sendError(res, "INTERNAL_SERVER_ERROR");
  }
});

router.post("/people", async (req, res) => {
  const person = normalizePersonInput(req.body);
  const validation = validatePersonInput(person);

  if (!validation.valid) {
    return sendError(res, validation.error);
  }

  try {
    const existingPerson = await db.query("SELECT id FROM people WHERE email = $1", [person.email]);

    if (existingPerson.rowCount > 0) {
      return sendError(res, "EMAIL_ALREADY_EXISTS");
    }

    const result = await db.query(
      "INSERT INTO people (full_name, email) VALUES ($1, $2) RETURNING id, full_name, email",
      [person.fullName, person.email]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    if (error.code === "23505") {
      return sendError(res, "EMAIL_ALREADY_EXISTS");
    }

    console.error("Failed to create person:", error);
    return sendError(res, "INTERNAL_SERVER_ERROR");
  }
});

router.put("/people/:id", async (req, res) => {
  const idValidation = validateId(req.params.id);

  if (!idValidation.valid) {
    return sendError(res, idValidation.error);
  }

  const person = normalizePersonInput(req.body);
  const validation = validatePersonInput(person);

  if (!validation.valid) {
    return sendError(res, validation.error);
  }

  try {
    const existingPerson = await db.query("SELECT id FROM people WHERE id = $1", [idValidation.id]);

    if (existingPerson.rowCount === 0) {
      return sendError(res, "PERSON_NOT_FOUND");
    }

    const duplicateEmail = await db.query(
      "SELECT id FROM people WHERE email = $1 AND id <> $2",
      [person.email, idValidation.id]
    );

    if (duplicateEmail.rowCount > 0) {
      return sendError(res, "EMAIL_ALREADY_EXISTS");
    }

    const result = await db.query(
      "UPDATE people SET full_name = $1, email = $2 WHERE id = $3 RETURNING id, full_name, email",
      [person.fullName, person.email, idValidation.id]
    );

    return res.json(result.rows[0]);
  } catch (error) {
    if (error.code === "23505") {
      return sendError(res, "EMAIL_ALREADY_EXISTS");
    }

    console.error("Failed to update person:", error);
    return sendError(res, "INTERNAL_SERVER_ERROR");
  }
});

router.delete("/people/:id", async (req, res) => {
  const idValidation = validateId(req.params.id);

  if (!idValidation.valid) {
    return sendError(res, idValidation.error);
  }

  try {
    const result = await db.query(
      "DELETE FROM people WHERE id = $1 RETURNING id, full_name, email",
      [idValidation.id]
    );

    if (result.rowCount === 0) {
      return sendError(res, "PERSON_NOT_FOUND");
    }

    return res.json({
      message: "PERSON_DELETED",
      person: result.rows[0],
    });
  } catch (error) {
    console.error("Failed to delete person:", error);
    return sendError(res, "INTERNAL_SERVER_ERROR");
  }
});

module.exports = router;

