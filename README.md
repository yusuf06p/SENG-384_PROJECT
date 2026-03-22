# Person Management System

A full-stack CRUD application for registering, listing, editing, and deleting people records. The system uses React for the frontend, Express for the API, PostgreSQL for persistence, and Docker Compose to run everything together.

## Project Structure

```text
.
|-- backend
|   |-- Dockerfile
|   |-- package.json
|   `-- src
|-- db
|   `-- init.sql
|-- frontend
|   |-- Dockerfile
|   |-- package.json
|   `-- src
|-- docker-compose.yml
|-- .env.example
`-- README.md
```

## Setup Instructions

1. Ensure Docker and Docker Compose are installed on your machine.
2. Review the default environment values in `.env.example` if you want to change credentials or ports.
3. Start the full stack application:

   ```bash
   docker compose up --build
   ```

4. Open the application in your browser:
   - Frontend: `http://localhost:3000`
   - Backend API: `http://localhost:5000/api`
   - PostgreSQL: `localhost:5432`

## Features

- Register people with client-side and server-side validation
- Prevent duplicate email addresses
- View all people in a responsive table
- Edit records inline
- Delete records with browser confirmation
- Keep the UI synchronized immediately after each CRUD operation

## Environment Variables

The application reads configuration from environment variables. The most important variables are:

```env
POSTGRES_DB=person_management
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres
DB_HOST=db
DB_PORT=5432
DB_NAME=person_management
DB_USER=postgres
DB_PASSWORD=postgres
PORT=5000
FRONTEND_ORIGIN=http://localhost:3000
VITE_API_BASE_URL=http://localhost:5000/api
```

Docker Compose is configured with repository-safe defaults, so `docker compose up --build` works without requiring a separate `.env` file.

## API Documentation

Base URL: `http://localhost:5000/api`

### Health Check

- `GET /health`
  - Response: `200 OK`

### People Endpoints

- `GET /people`
  - Description: Fetch all people
  - Response: `200 OK`

- `GET /people/:id`
  - Description: Fetch a single person by ID
  - Success Response: `200 OK`
  - Error Response: `404 Not Found` with `{ "error": "PERSON_NOT_FOUND" }`

- `POST /people`
  - Description: Create a new person
  - Request Body:

    ```json
    {
      "full_name": "Jane Doe",
      "email": "jane.doe@example.com"
    }
    ```

  - Success Response: `201 Created`
  - Error Responses:
    - `400 Bad Request` with validation errors such as `{ "error": "INVALID_EMAIL" }`
    - `409 Conflict` with `{ "error": "EMAIL_ALREADY_EXISTS" }`

- `PUT /people/:id`
  - Description: Update an existing person
  - Request Body:

    ```json
    {
      "full_name": "Jane A. Doe",
      "email": "jane.a.doe@example.com"
    }
    ```

  - Success Response: `200 OK`
  - Error Responses:
    - `400 Bad Request`
    - `404 Not Found`
    - `409 Conflict`

- `DELETE /people/:id`
  - Description: Delete a person by ID
  - Success Response: `200 OK`
  - Error Response: `404 Not Found`

## Error Format

All API failures return JSON in this format:

```json
{
  "error": "EMAIL_ALREADY_EXISTS"
}
```

## Screenshots

### Registration Page

![Registration Page](./screenshots/registration-page.png)

### Create Success

![Create Success](./screenshots/create-success.png)

### People List

![People List](./screenshots/people-list.png)

### Edit Mode

![Edit Mode](./screenshots/edit-mode.png)

### Update Success

![Update Success](./screenshots/update-success.png)

### Delete Success

![Delete Success](./screenshots/delete-success.png)
