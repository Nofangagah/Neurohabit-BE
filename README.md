# Neurohabit AI Backend

> AI-powered habit tracking backend with analytics, predictions, and intelligent recommendations using OpenRouter AI.

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge\&logo=typescript\&logoColor=white)
![Express](https://img.shields.io/badge/Express.js-000000?style=for-the-badge\&logo=express\&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma-2D3748?style=for-the-badge\&logo=prisma\&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge\&logo=mysql\&logoColor=white)
![OpenRouter](https://img.shields.io/badge/OpenRouter-AI-orange?style=for-the-badge)

AI-powered habit tracking backend built with Express.js, TypeScript, Prisma, MySQL, and OpenRouter AI.

## Features

* JWT Authentication
* Refresh Token Authentication
* Habit Tracking System
* Habit Log Tracking
* AI Insight Generation
* Correlation Analysis
* Smart Recommendation Engine
* Prediction Logic
* Analytics Engine
* Prisma ORM
* MySQL Database
* REST API Architecture

---

# Tech Stack

## Backend

* Node.js
* Express.js
* TypeScript

## Database

* MySQL
* Prisma ORM

## Authentication

### Register User

#### Endpoint

```http
POST /auth/register
```

#### Request

```json
{
  "name": "Novan",
  "email": "novan@test.com",
  "password": "123456"
}
```

#### Response

```json
{
  "success": true,
  "message": "User created successfully",
  "data": {
    "id": "uuid",
    "name": "Novan",
    "email": "novan@test.com"
  }
}
```

---

### Login User

#### Endpoint

```http
POST /auth/login
```

#### Request

```json
{
  "email": "novan@test.com",
  "password": "123456"
}
```

#### Response

```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "id": "uuid",
      "name": "Novan",
      "email": "novan@test.com"
    },
    "accessToken": "jwt_access_token"
  }
}
```

---

### Logout User

#### Endpoint

```http
POST /auth/logout
```

---

### Refresh Token

#### Endpoint

```http
POST /auth/refresh-token
```

---

## Authentication

* JWT Access Token
* Refresh Token
* HTTP Only Cookies

## AI

* OpenRouter API
* NVIDIA Nemotron 3 Nano Omni

---

# Project Structure

```bash
src/
 ├── config/
 ├── controller/
 ├── middleware/
 ├── routes/
 ├── service/
 ├── interface/
 ├── utils/
 └── app.ts
```

---

# AI Insight Flow

```txt
Habit Log Created
      ↓
Trigger AI Insight
      ↓
Analytics Engine
      ↓
Correlation Analysis
      ↓
Smart Recommendation
      ↓
AI Summary Generation
      ↓
Save Insight to Database
```

---

# Installation

## 1. Clone Repository

```bash
git clone https://github.com/yourusername/neurohabit-backend.git
cd neurohabit-backend
```

---

## 2. Install Dependencies

```bash
npm install
```

or

```bash
bun install
```

---

## 3. Setup Environment Variables

Create `.env` file:

```env
DATABASE_URL="mysql://root:@localhost:3306/neurohabit"

ACCESS_TOKEN_SECRET="your_access_secret"
REFRESH_TOKEN_SECRET="your_refresh_secret"

OPEN_ROUTER_API_KEY="your_openrouter_api_key"

NODE_ENV="development"
AI_TRIGGER_COUNT=5
AI_DEV_MODE=true
```

---

## 4. Prisma Migration

```bash
npx prisma migrate dev
```

---

## 5. Run Project

```bash
npm run dev
```

or

```bash
bun run dev
```

---

# API Documentation

Base URL:

```txt
http://localhost:3000
```

---

# Main Endpoints

## Authentication

| Method | Endpoint              |
| ------ | --------------------- |
| POST   | `/auth/register`      |
| POST   | `/auth/login`         |
| POST   | `/auth/logout`        |
| POST   | `/auth/refresh-token` |

---

## User

| Method | Endpoint     |
| ------ | ------------ |
| GET    | `/user/me`   |
| PUT    | `/user/edit` |

---

## Habit

### Create Habit

#### Endpoint

```http
POST /habit
```

#### Headers

```txt
Authorization: Bearer <access_token>
```

#### Request

```json
{
  "sleep": 7,
  "work": 8,
  "exercise": 1,
  "mood": 8,
  "note": "productive day",
  "entryDate": "2026-05-14"
}
```

#### Response

```json
{
  "success": true,
  "message": "Habit created successfully",
  "data": {
    "id": "uuid",
    "sleep": 7,
    "work": 8,
    "exercise": 1,
    "mood": 8
  }
}
```

---

### Get All Habits

#### Endpoint

```http
GET /habit
```

---

### Update Habit

#### Endpoint

```http
PUT /habit/:id
```

---

### Delete Habit

#### Endpoint

```http
DELETE /habit/:id
```

---

## Habit

| Method | Endpoint     |
| ------ | ------------ |
| POST   | `/habit`     |
| GET    | `/habit`     |
| GET    | `/habit/:id` |
| PUT    | `/habit/:id` |
| DELETE | `/habit/:id` |

---

## Habit Log

### Create Habit Log

#### Endpoint

```http
POST /habitlog
```

#### Request

```json
{
  "habitId": "habit_uuid",
  "value": 1
}
```

#### Response

```json
{
  "success": true,
  "message": "Habit log created successfully",
  "data": {
    "id": "uuid",
    "habitId": "habit_uuid",
    "value": 1
  }
}
```

---

### Get Habit Logs By Habit

#### Endpoint

```http
GET /habitlog/habit/:habitId
```

---

### Get Habit Logs By Range

#### Endpoint

```http
POST /habitlog/habit/:habitId/range
```

---

## Habit Log

| Method | Endpoint                         |
| ------ | -------------------------------- |
| POST   | `/habitlog`                      |
| GET    | `/habitlog/habit/:habitId`       |
| POST   | `/habitlog/habit/:habitId/range` |
| DELETE | `/habitlog/:logId`               |

---

## Insight

### Generate AI Insight

#### Endpoint

```http
POST /insight/generate
```

#### Description

Generate AI-powered insight based on user habit history.

#### Response

```json
{
  "success": true,
  "message": "Insight generated successfully",
  "data": {
    "summary": "Your sleep and mood patterns are stable.",
    "recommendation": "Increase exercise consistency.",
    "score": 88,
    "trend": "stable",
    "consistency": 0.82,
    "prediction": {
      "nextMood": 8
    },
    "correlations": {
      "sleepMood": 0.72,
      "exerciseMood": 0.61,
      "workMood": -0.35
    },
    "riskLevel": "low"
  }
}
```

---

### Get Latest Insight

#### Endpoint

```http
GET /insight/latest
```

---

### Get Insight History

#### Endpoint

```http
GET /insight/history
```

---

## Insight

| Method | Endpoint            |
| ------ | ------------------- |
| POST   | `/insight/generate` |
| GET    | `/insight/latest`   |
| GET    | `/insight/history`  |

---

# Example AI Insight Response

```json
{
  "summary": "Your sleep and mood patterns are stable.",
  "recommendation": "Increase exercise consistency to improve productivity.",
  "score": 88,
  "trend": "stable",
  "riskLevel": "low",
  "correlations": {
    "sleepMood": 0.72,
    "exerciseMood": 0.61,
    "workMood": -0.35
  }
}
```

---

# AI Features

## Analytics Engine

* Habit scoring
* Trend analysis
* Consistency calculation
* Mood prediction

## Correlation Engine

* Sleep vs Mood
* Exercise vs Mood
* Work vs Mood

## Recommendation Engine

* Smart recommendations
* Habit improvement suggestions
* Burnout prevention logic

---

# System Architecture

```txt
Client
   ↓
Express API
   ↓
Controllers
   ↓
Services Layer
   ↓
Prisma ORM
   ↓
MySQL Database

AI Pipeline:
Habit Logs
   ↓
Analytics Engine
   ↓
Correlation Analysis
   ↓
Recommendation Engine
   ↓
OpenRouter AI
   ↓
Insight Storage
```

---

# Security Features

* JWT Authentication
* Refresh Token Rotation
* HTTP Only Cookies
* Route Protection Middleware
* Prisma ORM Query Safety
* Input Validation

---

# Portfolio Highlights

This project demonstrates:

* Backend Architecture Design
* AI Service Integration
* REST API Development
* Authentication System
* Database Design
* Service Layer Pattern
* Analytics Engine Logic
* AI-triggered Processing Pipeline

---

# Future Improvements

* Real ML Prediction Model
* Burnout Detection
* Anomaly Detection
* Frontend Dashboard
* Real-time Notification
* WebSocket Integration
* AI Personalization

---

# Author

Nofan Zohrial

---

# License

MIT License
