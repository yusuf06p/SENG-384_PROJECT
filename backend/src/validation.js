const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function normalizePersonInput(body = {}) {
  return {
    fullName: typeof body.full_name === "string" ? body.full_name.trim() : "",
    email: typeof body.email === "string" ? body.email.trim().toLowerCase() : "",
  };
}

function validatePersonInput(person) {
  if (!person.fullName) {
    return { valid: false, error: "FULL_NAME_REQUIRED" };
  }

  if (!person.email) {
    return { valid: false, error: "EMAIL_REQUIRED" };
  }

  if (!EMAIL_REGEX.test(person.email)) {
    return { valid: false, error: "INVALID_EMAIL" };
  }

  return { valid: true };
}

function validateId(idParam) {
  const id = Number(idParam);

  if (!Number.isInteger(id) || id < 1) {
    return { valid: false, error: "INVALID_ID" };
  }

  return { valid: true, id };
}

module.exports = {
  normalizePersonInput,
  validateId,
  validatePersonInput,
};

