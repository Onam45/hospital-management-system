# 🏥 Hospital Management System

A full-stack web application built to digitize and streamline day-to-day hospital operations—from patient registration and doctor scheduling to appointment booking, medical records, and billing.

---

## 🚀 Key Features & Modules

- **Admin Authentication:** Secure login system for hospital administrators.
- **Interactive Dashboard:** Real-time overview with visual charts (patients, doctors, appointments, and monthly reports) powered by Chart.js.
- **Patient Management:** Complete CRUD operations to add, view, update, and delete patient profiles (including blood group, age, contact, and gender).
- **Doctor Management:** Manage doctor profiles, specializations, consultation fees, working days, and timings.
- **Appointment Scheduling:** Book and track appointments between patients and doctors.
- **Department Management:** Organize hospital departments with floor details and descriptions.
- **Billing & Medical Records:** Maintain patient medical histories and manage billing records.
- **Reports:** Generate visual hospital performance and operational reports.

---

## 🛠️ Tech Stack

### Frontend
- **React JS (Vite)** – Component-based UI with React Hooks (`useState`, `useEffect`) and React Router
- **Bootstrap 5** – Responsive layout, grid system, forms, cards, and tables
- **Chart.js** – Data visualization and analytics graphs
- **HTML5, CSS3, JavaScript (ES6+)**

### Backend & Database
- **Java & Spring Boot** – RESTful API development and business logic
- **Spring Data JPA & Hibernate** – ORM and database operations
- **MySQL** – Relational database (`hospital`) for persistent storage

### Tools
- VS Code, IntelliJ IDEA / Eclipse, Postman, Maven, Git & GitHub

---

## 🏗️ System Architecture

```text
React JS (Frontend)  <--->  REST API (JSON / HTTP)  <--->  Spring Boot (Backend)  <--->  MySQL Database