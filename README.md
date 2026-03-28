# DevMeter - PERN Stack SAAS App with JWT authentication

## Features
- very clean and minimalistic UI using tailwind css
- dark and light themes as per user's preference
- user can mark their keys inactive
- implementation of rate limit
- appropriate notification for user actions
- JWT authentication
- Full docker support

## Tech Stack
### Frontend
- Vite
- Tailwind CSS 
- React
- TypeScript
- React Hot Toast
### Backend
- Express
- Node.js
- TypeScript
### Database 
- PostgreSQL
### Authentication 
- JSON Web Tokens(JWT)

## Installation and Setup
- Clone git repo : https://github.com/vickykalsi/devmeter-app.git
- Install frontend dependencies
```
cd "devmeter-app"/frontend
npm install
```
- Create two env files - .env.production and .env.development
```
VITE_API_URL=http://localhost:3000
```
- Install backend dependencies
```
cd "devmeter-app"/backend
npm install
```
- Create .env file
```
FRONTEND_BASE_URL=http://localhost:5173
DB_CONNECTION_STRING=postgres://postgres:1234@localhost:5432/api_meter
JWT_SECRET_STRING=this is my JWT secret string
NODE_ENV=development
```
- Install root dependencies
```
cd "devmeter-app"
npm install
```
- Start App
```
npm run dev
```
- Visit http://localhost:5173 on your browser 

## Notes
- make sure postgres server is running
- database api_meter must exist

## Docker Support
This project can also be run using docker compose which will start below containers
- Frontend
- Backend
- PostgreSQL Database

## Requirements
- Docker 

## Start Containers
From project root
```
docker compose up -d --build
```
this will start all 3 containers

## Stop Containers
```
docker compose down
```

## Access the App
### Frontend : http://localhost:5173
### Backend : http://loclahost:3000
### Database : localhost:5432