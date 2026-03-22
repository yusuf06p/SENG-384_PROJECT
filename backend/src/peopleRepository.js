const config = require("./config");
const db = require("./db");

let nextMemoryId = 1;
let memoryPeople = [];

function mapPerson(person) {
  return {
    id: person.id,
    full_name: person.full_name,
    email: person.email,
  };
}

async function getAllPeople() {
  if (config.storageMode === "memory") {
    return [...memoryPeople].sort((leftPerson, rightPerson) => leftPerson.id - rightPerson.id);
  }

  const result = await db.query("SELECT id, full_name, email FROM people ORDER BY id ASC");
  return result.rows;
}

async function getPersonById(id) {
  if (config.storageMode === "memory") {
    return memoryPeople.find((person) => person.id === id) || null;
  }

  const result = await db.query("SELECT id, full_name, email FROM people WHERE id = $1", [id]);
  return result.rows[0] || null;
}

async function findPersonByEmail(email, excludedId = null) {
  if (config.storageMode === "memory") {
    return (
      memoryPeople.find(
        (person) => person.email === email && (excludedId === null || person.id !== excludedId)
      ) || null
    );
  }

  const query = excludedId === null
    ? "SELECT id, full_name, email FROM people WHERE email = $1"
    : "SELECT id, full_name, email FROM people WHERE email = $1 AND id <> $2";
  const params = excludedId === null ? [email] : [email, excludedId];
  const result = await db.query(query, params);
  return result.rows[0] || null;
}

async function createPerson(person) {
  if (config.storageMode === "memory") {
    const createdPerson = mapPerson({
      id: nextMemoryId,
      full_name: person.fullName,
      email: person.email,
    });

    nextMemoryId += 1;
    memoryPeople.push(createdPerson);
    return createdPerson;
  }

  const result = await db.query(
    "INSERT INTO people (full_name, email) VALUES ($1, $2) RETURNING id, full_name, email",
    [person.fullName, person.email]
  );

  return result.rows[0];
}

async function updatePerson(id, person) {
  if (config.storageMode === "memory") {
    const personIndex = memoryPeople.findIndex((memoryPerson) => memoryPerson.id === id);

    if (personIndex === -1) {
      return null;
    }

    const updatedPerson = mapPerson({
      id,
      full_name: person.fullName,
      email: person.email,
    });

    memoryPeople[personIndex] = updatedPerson;
    return updatedPerson;
  }

  const result = await db.query(
    "UPDATE people SET full_name = $1, email = $2 WHERE id = $3 RETURNING id, full_name, email",
    [person.fullName, person.email, id]
  );

  return result.rows[0] || null;
}

async function deletePerson(id) {
  if (config.storageMode === "memory") {
    const personIndex = memoryPeople.findIndex((person) => person.id === id);

    if (personIndex === -1) {
      return null;
    }

    const [deletedPerson] = memoryPeople.splice(personIndex, 1);
    return deletedPerson;
  }

  const result = await db.query(
    "DELETE FROM people WHERE id = $1 RETURNING id, full_name, email",
    [id]
  );

  return result.rows[0] || null;
}

module.exports = {
  createPerson,
  deletePerson,
  findPersonByEmail,
  getAllPeople,
  getPersonById,
  updatePerson,
};
