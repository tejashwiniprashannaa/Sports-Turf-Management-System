# Turf ERP SaaS 🏟️

A centralized sports arena and turf booking platform designed to streamline turf management, slot booking, and analytics for sports facility owners.

Built using React, Spring Boot, and PostgreSQL with secure authentication and role-based access control.

---

# Features

- 🔐 JWT Authentication
- 🔒 BCrypt Password Hashing
- 👥 Role-Based Access Control (ADMIN / USER)
- 🏟️ Turf Management (Add, Delete)
- 📅 Booking Management
- ⚡ Slot Conflict Detection (No Double Bookings)
- 📊 Analytics Dashboard with Live Charts
- 📱 Responsive User Interface

---

# Tech Stack

## Frontend
- React + Vite
- React Router
- Axios
- Recharts

## Backend
- Spring Boot 3
- Spring Security
- JWT (HMAC-SHA256)
- BCrypt Password Encoding
- Spring Data JPA + Hibernate
- PostgreSQL
- Maven

---

# Screenshots

## Login Page
![alt text](image-3.png)

## Dashboard
![alt text](image.png)

## Booking Page
![alt text](image-4.png)

## Analytics Dashboard
![alt text](image-2.png)

## Turf Management (Admin)
![alt text](image-1.png)

---

# Project Structure

```bash
turf-erp-saas/
 ├── turf-backend/       # Spring Boot REST API
 └── turf-frontend/      # React Frontend (Vite)
```

# Setup Instructions

## Prerequisites

- Java 17+
- PostgreSQL
- Node.js 18+
- Maven

---

## Backend Setup

```bash
cd turf-backend
mvn spring-boot:run
```

Backend runs at:

```bash
http://localhost:8080
```

---

## Frontend Setup

```bash
cd turf-frontend
npm install
npm run dev
```

Frontend runs at:

```bash
http://localhost:5173
```

---

# Security Features

- Passwords securely stored using BCrypt hashing
- JWT-based authentication flow
- Role-based route protection
- Admin-only management features

---

# Planned Improvements

- User self-registration module
- Advanced route-level JWT authorization improvements
- UI migration to Tailwind CSS
- Online deployment and cloud hosting

---

# Author

## Tejashwini RP

B.Tech CSBS — 3rd Year

GitHub: https://github.com/tejashwiniprashannaa

LinkedIn: www.linkedin.com/in/tejashwini-prashanna-845b67320 