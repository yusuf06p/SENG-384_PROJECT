const STATUS_CODES = {
  FULL_NAME_REQUIRED: 400,
  EMAIL_REQUIRED: 400,
  INVALID_EMAIL: 400,
  INVALID_ID: 400,
  INVALID_JSON: 400,
  EMAIL_ALREADY_EXISTS: 409,
  PERSON_NOT_FOUND: 404,
  ENDPOINT_NOT_FOUND: 404,
  INTERNAL_SERVER_ERROR: 500,
};

function sendError(res, errorCode) {
  return res.status(STATUS_CODES[errorCode] || 500).json({ error: errorCode });
}

module.exports = {
  sendError,
};
