# Mongoose REST API

A simple REST API built with Node.js, Express, and Mongoose.

## Project structure

```text
mongoose-rest-api/
├── config/
│   └── .env
├── models/
│   └── User.js
├── .gitignore
├── package.json
├── README.md
└── server.js
```

## Installation

```bash
npm install
```

If you are starting from scratch instead:

```bash
npm init -y
npm install express mongoose dotenv
```

## Database

The default `.env` configuration uses a local MongoDB database:

```env
MONGO_URI=mongodb://127.0.0.1:27017/usersdb
PORT=3000
```

You can replace `MONGO_URI` with a MongoDB Atlas connection string.

## Run the API

```bash
npm start
```

For Node.js versions supporting `--watch`:

```bash
npm run dev
```

## Postman tests

### GET all users

```http
GET http://localhost:3000/users
```

### POST a user

```http
POST http://localhost:3000/users
Content-Type: application/json
```

Body:

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "age": 25
}
```

### PUT a user

Replace `USER_ID` with the MongoDB `_id`:

```http
PUT http://localhost:3000/users/USER_ID
Content-Type: application/json
```

Body:

```json
{
  "name": "John Updated",
  "age": 26
}
```

### DELETE a user

Replace `USER_ID` with the MongoDB `_id`:

```http
DELETE http://localhost:3000/users/USER_ID
```
