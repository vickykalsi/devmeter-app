# DevMeter - PERN Stack SaaS App with JWT Authentication

## Features

* Clean and minimalistic UI using Tailwind CSS
* Dark and light themes based on user preference
* Ability to mark API keys as inactive
* Rate limiting implementation
* User-friendly notifications for actions
* JWT-based authentication
* Full Docker support

---

## Tech Stack

### Frontend

* Vite
* React
* TypeScript
* Tailwind CSS
* React Hot Toast

### Backend

* Node.js
* Express
* TypeScript

### Database

* PostgreSQL

### Authentication

* JSON Web Tokens (JWT)

---

## Local Installation and Setup

### 1. Clone Repository

```
git clone https://github.com/vickykalsi/devmeter-app.git
cd devmeter-app
```

---

### 2. Frontend Setup

```
cd frontend
npm install
```

Create environment files:

```
.env.development
.env.production
```

Add:

```
VITE_API_URL=http://localhost:3000
```

---

### 3. Backend Setup

```
cd ../backend
npm install
```

Create `.env` file:

```
FRONTEND_BASE_URL=http://localhost:5173
DB_CONNECTION_STRING=postgres://postgres:1234@localhost:5432/api_meter
JWT_SECRET_STRING=your_secret_key
NODE_ENV=development
```

---

### 4. Start Application

```
npm run dev
```

Visit:

```
http://localhost:5173
```

---

## Notes

* Ensure PostgreSQL is running locally
* Database `api_meter` must exist

---

## Docker Setup

Run the entire application using Docker Compose.

### Requirements

* Docker installed

---

### 1. Create Root `.env` File

Create a `.env` file in the project root:

```
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_postgresql_password
POSTGRES_DB=api_meter
FRONTEND_BASE_URL=http://frontend
DB_CONNECTION_STRING=postgres://postgres:your_postgresql_password@database:5432/api_meter
NODE_ENV=development
```

> ⚠️ Ensure the password matches in both variables.

---

### 2. Start Containers

```
docker compose up -d --build
```

This will start:

* Frontend (Nginx)
* Backend (Node.js)
* PostgreSQL database

---

### 3. Stop Containers

```
docker compose down
```

---

### 4. Access Application

```
http://localhost
```
