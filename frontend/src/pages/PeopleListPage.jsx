import { useState } from "react";
import StatusMessage from "../components/StatusMessage";
import { getErrorMessage, validatePersonForm } from "../errorMessages";

function PeopleListPage({ people, isLoading, loadError, onDelete, onRefresh, onUpdate }) {
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState({ full_name: "", email: "" });
  const [fieldErrors, setFieldErrors] = useState({});
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isDeletingId, setIsDeletingId] = useState(null);

  function startEditing(person) {
    setEditingId(person.id);
    setEditForm({
      full_name: person.full_name,
      email: person.email,
    });
    setFieldErrors({});
    setSuccessMessage("");
    setErrorMessage("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditForm({ full_name: "", email: "" });
    setFieldErrors({});
  }

  function handleEditChange(event) {
    const { name, value } = event.target;

    setEditForm((current) => ({
      ...current,
      [name]: value,
    }));

    setFieldErrors((current) => ({
      ...current,
      [name]: "",
    }));
  }

  async function handleSave(personId) {
    const validationErrors = validatePersonForm(editForm);

    if (Object.keys(validationErrors).length > 0) {
      setFieldErrors(validationErrors);
      setSuccessMessage("");
      setErrorMessage("Please fix the highlighted fields.");
      return;
    }

    try {
      setIsSaving(true);
      await onUpdate(personId, {
        full_name: editForm.full_name.trim(),
        email: editForm.email.trim(),
      });

      setEditingId(null);
      setEditForm({ full_name: "", email: "" });
      setFieldErrors({});
      setErrorMessage("");
      setSuccessMessage("Person updated successfully.");
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(getErrorMessage(error.message));
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(person) {
    const shouldDelete = window.confirm(`Delete ${person.full_name}?`);

    if (!shouldDelete) {
      return;
    }

    try {
      setIsDeletingId(person.id);
      await onDelete(person.id);
      setSuccessMessage("Person deleted successfully.");
      setErrorMessage("");

      if (editingId === person.id) {
        cancelEditing();
      }
    } catch (error) {
      setSuccessMessage("");
      setErrorMessage(getErrorMessage(error.message));
    } finally {
      setIsDeletingId(null);
    }
  }

  return (
    <section className="panel-card panel-card--wide">
      <div className="panel-header panel-header--split">
        <div>
          <p className="eyebrow">People List</p>
          <h1>Review, edit, and remove records in one place.</h1>
        </div>
        <button className="ghost-button" type="button" onClick={onRefresh}>
          Refresh
        </button>
      </div>

      <StatusMessage tone="success" message={successMessage} />
      <StatusMessage tone="error" message={errorMessage || loadError} />

      <div className="table-shell">
        <table className="people-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Full Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  Loading people...
                </td>
              </tr>
            ) : people.length === 0 ? (
              <tr>
                <td colSpan="4" className="empty-state">
                  No people have been registered yet.
                </td>
              </tr>
            ) : (
              people.map((person) => {
                const isEditing = editingId === person.id;

                return (
                  <tr key={person.id}>
                    <td>{person.id}</td>
                    <td data-label="Full Name">
                      {isEditing ? (
                        <div className="inline-field">
                          <input
                            type="text"
                            name="full_name"
                            value={editForm.full_name}
                            onChange={handleEditChange}
                          />
                          {fieldErrors.full_name ? <small>{fieldErrors.full_name}</small> : null}
                        </div>
                      ) : (
                        person.full_name
                      )}
                    </td>
                    <td data-label="Email">
                      {isEditing ? (
                        <div className="inline-field">
                          <input
                            type="email"
                            name="email"
                            value={editForm.email}
                            onChange={handleEditChange}
                          />
                          {fieldErrors.email ? <small>{fieldErrors.email}</small> : null}
                        </div>
                      ) : (
                        person.email
                      )}
                    </td>
                    <td className="action-group" data-label="Actions">
                      {isEditing ? (
                        <>
                          <button
                            className="primary-button primary-button--small"
                            type="button"
                            onClick={() => handleSave(person.id)}
                            disabled={isSaving}
                          >
                            {isSaving ? "Saving..." : "Save"}
                          </button>
                          <button
                            className="ghost-button ghost-button--small"
                            type="button"
                            onClick={cancelEditing}
                          >
                            Cancel
                          </button>
                        </>
                      ) : (
                        <>
                          <button
                            className="ghost-button ghost-button--small"
                            type="button"
                            onClick={() => startEditing(person)}
                          >
                            Edit
                          </button>
                          <button
                            className="danger-button danger-button--small"
                            type="button"
                            onClick={() => handleDelete(person)}
                            disabled={isDeletingId === person.id}
                          >
                            {isDeletingId === person.id ? "Deleting..." : "Delete"}
                          </button>
                        </>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default PeopleListPage;

