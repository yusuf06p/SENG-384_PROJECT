import { Link } from "react-router-dom";
import { useState } from "react";
import StatusMessage from "../components/StatusMessage";
import { getErrorMessage, validatePersonForm } from "../errorMessages";

const initialFormState = {
  full_name: "",
  email: "",
};

function RegistrationPage({ onCreate }) {
  const [formData, setFormData] = useState(initialFormState);
  const [fieldErrors, setFieldErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    setFieldErrors((current) => ({
      ...current,
      [name]: "",
    }));

    setSuccessMessage("");
    setErrorMessage("");
  }

  async function handleSubmit(event) {
    event.preventDefault();

    const validationErrors = validatePersonForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setSuccessMessage("");
      setErrorMessage("Please fix the highlighted fields.");
      return;
    }

    try {
      setIsSubmitting(true);
      await onCreate({
        full_name: formData.full_name.trim(),
        email: formData.email.trim(),
      });

      setFormData(initialFormState);
      setFieldErrors({});
      setErrorMessage("");
      setSuccessMessage("Person registered successfully.");
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(getErrorMessage(error.message));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <section className="content-grid">
      <div className="hero-card">
        <p className="eyebrow">Registration</p>
        <h1>Manage people with a simple, reliable workflow.</h1>
        <p className="hero-copy">
          Add a person with validated contact details, then switch to the list view to edit or
          delete records instantly.
        </p>
        <Link className="secondary-link" to="/people">
          Open the people list
        </Link>
      </div>

      <div className="panel-card">
        <div className="panel-header">
          <h2>Create Person</h2>
          <p>Both fields are required and email addresses must be unique.</p>
        </div>

        <StatusMessage tone="success" message={successMessage} />
        <StatusMessage tone="error" message={errorMessage} />

        <form className="person-form" onSubmit={handleSubmit} noValidate>
          <label className="field">
            <span>Full Name</span>
            <input
              type="text"
              name="full_name"
              value={formData.full_name}
              onChange={handleChange}
              placeholder="Jane Doe"
            />
            {fieldErrors.full_name ? <small>{fieldErrors.full_name}</small> : null}
          </label>

          <label className="field">
            <span>Email</span>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="jane.doe@example.com"
            />
            {fieldErrors.email ? <small>{fieldErrors.email}</small> : null}
          </label>

          <button className="primary-button" type="submit" disabled={isSubmitting}>
            {isSubmitting ? "Saving..." : "Register Person"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default RegistrationPage;

