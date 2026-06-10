# Authentication Test API

Minimal Express API for testing two flows:

- Register: `POST /api/auth/register`
- Login: `POST /api/auth/login`

## Setup

Create `.env` from `.env.example` and set:

```env
PORT=3000
MONGO_URI=mongodb://localhost:27017/auth_db
JWT_SECRET=your_jwt_secret_key
```

Install and run:

```bash
npm install
npm run dev
```

## Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "username": "tester",
  "email": "tester@example.com",
  "password": "secret123"
}
```

## Login

```http
POST /api/auth/login
Content-Type: application/json

{
  "email": "tester@example.com",
  "password": "secret123"
}
```
