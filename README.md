# ES Magico Assignment

## Overview

This project is a basic MERN stack application built for the assignment.  
It allows users to create projects and manage tasks with some simple workflow features.

---

## Tech Stack

- React (Vite)
- Node.js
- Express.js
- MongoDB
- JWT Authentication

---

## Features

- User Signup and Login
- Project creation and listing
- Task creation, update, and delete
- Task status update
- Basic dependency selection (stored only)
- Simple execution logic (priority-based sorting)
- Basic simulation logic (based on available time)
- Version number increment on update

---

## Scope

This implementation focuses on creating a working application with basic functionality.

Some advanced workflow features are not deeply implemented, and the logic is kept simple.

---

## Execution Logic

Tasks are sorted based on:
- Priority (higher first)
- Estimated hours (lower first)

---

## Simulation Logic

Tasks are selected based on available hours and priority.

---

## Assumptions

- Dependencies are stored but not validated
- Execution logic is simplified
- Real-time updates are not included
- The system is built as a basic version for demonstration

---

## Setup

### Backend
cd backend
npm install
npm run dev


### Frontend
cd frontend
npm install
npm run dev


---

## Author

Maseera Baig