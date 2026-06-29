# Full-Stack Simple CRUD Management Dashboard

A clean, light-weight, and fully functional User Management application built using **Spring Boot (v4.x)**, **React 19**, **Tailwind CSS**, and **MySQL**. This project demonstrates a core **Layered Architecture** backend synchronized in real-time with a dynamic React single-page frontend to perform standard Create, Read, Update, and Delete (CRUD) operations without framework overhead (No Spring Security/JWT enabled).

---

## 🚀 Key Features

- **Decoupled Layered Architecture:** Backend cleanly segregated into Controller, DTO, Service, ServiceImpl, Model, Exception, and Repository layers.
- **Data Privacy via DTOs:** Uses a strict Request/Response mapping pattern (`UserDTO`) ensuring sensitive entity data (like plain-text passwords) is never leaked over HTTP network payloads.
- **Global Exception Control:** Natively captures database faults and constraints (e.g., trying to fetch a missing ID or saving a duplicate email) returning semantic HTTP Status Signals (`404 Not Found` / `400 Bad Request`).
- **Synchronous Data Streaming:** High-performance data synchronization using **Axios Services** inside React hooks (`useEffect`) to flash instantly updated grid records without manual page refreshes.
- **CORS Configured Endpoints:** Full cross-origin access configuration allowing secure communications between standard Vite (`5173`) and Tomcat (`8080`) ports.

---

## 📂 Project Architecture Structure

### 🧱 Backend Structure (`src/main/java/...`)
- `model/` : Core Hibernate entity definitions mapping schemas cleanly into MySQL tables.
- `dto/` : Data Transfer Objects filtering safe view layouts for frontend parsing.
- `repository/` : Data access boundaries extending Spring Data JPA abstractions.
- `service/` & `serviceImpl/` : Core business rules managing transactional operations and error conditions.
- `exception/` : Global advice blocks guarding network responses from operational exceptions.
- `controller/` : Clean REST endpoints exposed via specific mappings.

### 🎨 Frontend Structure (`src/...`)
- `service/` : Custom Axios instances managing standardized asynchronous network requests.
- `components/` : Dynamic components like navigation layers (`Navbar.jsx`) and operational input fields (`UserForm.jsx`).
- `pages/` : Workspace canvas orchestration (`Dashboard.jsx`) managing layout states.

---

## ⚙️ Quick Start Setup Guide

### 1. Database Provisioning
Spin up your local MySQL CLI or Workbench instance and initialize a schema workspace:
```sql
CREATE DATABASE auth_db;


2. Backend BootstrappingNavigate to src/main/resources/application.properties and synchronize your MySQL credentials:Propertiesspring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD_HERE
Compile and start up your backend instance using Maven or your favorite IDE:Bashmvn spring-boot:run
The Tomcat engine will cleanly boot on default port 8080.3. Frontend OrchestrationOpen your terminal inside the frontend wrapper directory and install project modules before initializing Vite:Bashnpm install
npm run dev
The React instance will expose a developer tunnel at http://localhost:5173.🛣️ API Endpoints IndexMethodEndpointDescriptionPayload (JSON)POST/api/usersCreates a fresh user record{ "username": "mantu", "email": "mantu@test.com", "password": "123" }GET/api/usersFetches all records from databaseNoneGET/api/users/{id}Fetches a single record using IDNonePUT/api/users/{id}Updates existing properties of a user{ "username": "mantu_dev", "email": "mantu_new@test.com" }DELETE/api/users/{id}Removes a row completely from the system
