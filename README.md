# Loan Backend

Backend service for a Loan Application Management System, built with Node.js and Express.js. This repository contains the Task 01 deliverable: project setup, folder architecture, and the base CRUD routes for the loan resource.

## Tech Stack

- Node.js
- Express.js
- dotenv (environment variables)
- cors
- nodemon (development)

## Prerequisites

- Node.js v18 or later
- npm

## Getting Started

1. Open the project folder:

   ```bash
   cd loan-backend
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create your environment file from the template:

   ```bash
   copy .env.example .env
   ```

   On macOS/Linux use `cp .env.example .env`.

4. Start the server:

   ```bash
   npm run dev
   ```

   For a normal (non-watch) start use `npm start`.

The server runs on `http://localhost:5000` by default.

## Environment Variables

| Variable | Description          | Default |
|----------|----------------------|---------|
| PORT     | Port the server uses | 5000    |

The `.env` file is ignored by Git. Use `.env.example` as the reference for required variables.

## API Endpoints

Base URL: `http://localhost:5000/api`

| Method | Endpoint    | Description                    | Success Status |
|--------|-------------|--------------------------------|----------------|
| GET    | `/loan`     | Get all loan applications      | 200            |
| POST   | `/loan`     | Create a new loan application  | 201            |
| GET    | `/loan/:id` | Get a loan application by ID   | 200            |
| PUT    | `/loan/:id` | Update a loan application      | 200            |
| DELETE | `/loan/:id` | Delete a loan application      | 200            |

> Note: At this stage the route handlers are placeholders that return a JSON message. Controllers, services, validation and database integration will be added in later tasks.

### Example Request

```bash
curl -X POST http://localhost:5000/api/loan \
  -H "Content-Type: application/json" \
  -d '{"applicantName": "Ali"}'
```

### Example Response

```json
{
  "message": "Create loan application (placeholder)",
  "data": { "applicantName": "Ali" }
}
```

## Project Structure

```
loan-backend/
├── src/
│   ├── config/        Environment and application settings
│   ├── controllers/   HTTP request and response handling
│   ├── database/      Connection, migrations and seeders
│   ├── enums/         Application-wide constants
│   ├── errors/        Custom error classes
│   ├── middleware/    Validation and error handling
│   ├── models/        Database models
│   ├── routes/        Endpoint definitions
│   ├── schemas/       Request validation schemas
│   ├── scrapers/      Optional external data fetchers
│   ├── services/      Business logic
│   └── utils/         Reusable helper functions
├── .env               Local environment variables (not committed)
├── .env.example       Environment variable template
├── .gitignore
├── .sequelizerc       Sequelize CLI configuration
├── app.js             Application entry point
├── package.json
└── README.md
```

## Request Flow

```
Client -> app.js (/api) -> routes/index.js (/loan) -> routes/loan.route.js -> handler -> JSON response
```

## Project Status

Task 01 completed: project setup, folder structure, and base CRUD routes (placeholder handlers).

## Author

Shifa Abbasi