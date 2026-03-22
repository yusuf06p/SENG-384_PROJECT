const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const API_ERROR_MESSAGES = {
  FULL_NAME_REQUIRED: "Full name is required.",
  EMAIL_REQUIRED: "Email is required.",
  INVALID_EMAIL: "Please enter a valid email address.",
  INVALID_ID: "The selected record is invalid.",
  INVALID_JSON: "The submitted data could not be read.",
  EMAIL_ALREADY_EXISTS: "This email is already registered.",
  PERSON_NOT_FOUND: "The requested person could not be found.",
  ENDPOINT_NOT_FOUND: "The requested endpoint could not be found.",
  REQUEST_FAILED: "The request could not be completed.",
  INTERNAL_SERVER_ERROR: "Something went wrong on the server.",
};

export function getErrorMessage(code) {
  return API_ERROR_MESSAGES[code] || "An unexpected error occurred.";
}

export function validatePersonForm(values) {
  const errors = {};
  const fullName = values.full_name?.trim() || "";
  const email = values.email?.trim() || "";

  if (!fullName) {
    errors.full_name = "Full name is required.";
  }

  if (!email) {
    errors.email = "Email is required.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }

  return errors;
}
