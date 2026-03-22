import { useEffect, useState } from "react";
import { Navigate, NavLink, Route, Routes } from "react-router-dom";
import { createPerson, deletePerson, fetchPeople, updatePerson } from "./api";
import { getErrorMessage } from "./errorMessages";
import PeopleListPage from "./pages/PeopleListPage";
import RegistrationPage from "./pages/RegistrationPage";

function App() {
  const [people, setPeople] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  async function loadPeople() {
    try {
      setIsLoading(true);
      const data = await fetchPeople();
      setPeople(data);
      setLoadError("");
    } catch (error) {
      setLoadError(getErrorMessage(error.message));
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    loadPeople();
  }, []);

  async function handleCreate(payload) {
    const createdPerson = await createPerson(payload);

    setPeople((current) =>
      [...current, createdPerson].sort((leftPerson, rightPerson) => leftPerson.id - rightPerson.id)
    );

    return createdPerson;
  }

  async function handleUpdate(id, payload) {
    const updatedPerson = await updatePerson(id, payload);

    setPeople((current) =>
      current.map((person) => (person.id === id ? updatedPerson : person))
    );

    return updatedPerson;
  }

  async function handleDelete(id) {
    await deletePerson(id);

    setPeople((current) => current.filter((person) => person.id !== id));
  }

  return (
    <div className="app-shell">
      <header className="topbar">
        <div>
          <p className="eyebrow">Person Management System</p>
          <h1>Containerized CRUD management for people records.</h1>
        </div>

        <nav className="nav-pills" aria-label="Primary navigation">
          <NavLink
            to="/"
            className={({ isActive }) => (isActive ? "nav-pill nav-pill--active" : "nav-pill")}
          >
            Registration
          </NavLink>
          <NavLink
            to="/people"
            className={({ isActive }) => (isActive ? "nav-pill nav-pill--active" : "nav-pill")}
          >
            People List
          </NavLink>
        </nav>
      </header>

      <Routes>
        <Route path="/" element={<RegistrationPage onCreate={handleCreate} />} />
        <Route
          path="/people"
          element={
            <PeopleListPage
              people={people}
              isLoading={isLoading}
              loadError={loadError}
              onDelete={handleDelete}
              onRefresh={loadPeople}
              onUpdate={handleUpdate}
            />
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
}

export default App;

