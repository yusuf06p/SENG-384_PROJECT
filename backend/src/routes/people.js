const express = require("express");
const { sendError } = require("../errors");
const peopleRepository = require("../peopleRepository");
const { normalizePersonInput, validateId, validatePersonInput } = require("../validation");

const router = express.Router();

router.get("/people", async (_req, res) => {
  try {
    const people = await peopleRepository.getAllPeople();
    return res.json(people);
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
    const person = await peopleRepository.getPersonById(idValidation.id);

    if (!person) {
      return sendError(res, "PERSON_NOT_FOUND");
    }

    return res.json(person);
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
    const existingPerson = await peopleRepository.findPersonByEmail(person.email);

    if (existingPerson) {
      return sendError(res, "EMAIL_ALREADY_EXISTS");
    }

    const createdPerson = await peopleRepository.createPerson(person);
    return res.status(201).json(createdPerson);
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
    const existingPerson = await peopleRepository.getPersonById(idValidation.id);

    if (!existingPerson) {
      return sendError(res, "PERSON_NOT_FOUND");
    }

    const duplicateEmail = await peopleRepository.findPersonByEmail(person.email, idValidation.id);

    if (duplicateEmail) {
      return sendError(res, "EMAIL_ALREADY_EXISTS");
    }

    const updatedPerson = await peopleRepository.updatePerson(idValidation.id, person);
    return res.json(updatedPerson);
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
    const deletedPerson = await peopleRepository.deletePerson(idValidation.id);

    if (!deletedPerson) {
      return sendError(res, "PERSON_NOT_FOUND");
    }

    return res.json({
      message: "PERSON_DELETED",
      person: deletedPerson,
    });
  } catch (error) {
    console.error("Failed to delete person:", error);
    return sendError(res, "INTERNAL_SERVER_ERROR");
  }
});

module.exports = router;
