const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

async function parseResponse(response) {
  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.error || "REQUEST_FAILED");
  }

  return data;
}

export async function fetchPeople() {
  const response = await fetch(`${API_BASE_URL}/people`);
  return parseResponse(response);
}

export async function createPerson(payload) {
  const response = await fetch(`${API_BASE_URL}/people`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function updatePerson(id, payload) {
  const response = await fetch(`${API_BASE_URL}/people/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });

  return parseResponse(response);
}

export async function deletePerson(id) {
  const response = await fetch(`${API_BASE_URL}/people/${id}`, {
    method: "DELETE",
  });

  return parseResponse(response);
}

