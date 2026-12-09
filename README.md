# Smart Clinic Management System

A responsive clinic operations MVP built as a **modular monolith** for one clinic, with clinic identifiers in the data model to support future expansion.

## Technology stack

- **Frontend:** React, Vite, Tailwind CSS, Lucide React
- **Backend:** Java 21, Spring Boot 3.4, Spring Web, Spring Security, JWT
- **Persistence:** PostgreSQL 16, Spring Data JPA / Hibernate, Flyway
- **Local infrastructure:** Docker Compose

## Implemented in this MVP

- Admin/receptionist/doctor/patient role-aware login with JWT.
- Patient registration.
- Patient self-service token booking for an account with a linked patient profile.
- Receptionist fixed-time appointment creation with overlapping-slot validation.
- Atomic token allocation per doctor and date.
- Doctor-specific queue, manual receptionist check-in, doctor call-next.
- Appointment-priority handling for checked-in scheduled patients within 10 minutes of their reserved start time.
- Consultation start/completion and prescription-item persistence.
- Follow-up reminder intent and audit log records.
- React dashboard, queue, appointment, patient, doctor and prescription views, plus a local preview mode.

See [Implementation Status](docs/05-development/implementation-status.md) for the boundaries of this build.

## Run locally with Docker

Requirements: Docker Desktop with Docker Compose.

```bash
docker compose up --build
```

Open:
- Frontend: http://localhost:5173
- Backend API: http://localhost:8080/api

The database is initialized by Flyway on backend startup.

### Demo accounts

| Role | Email | Password |
|---|---|---|
| Admin | admin@careflow.local | Admin@123 |
| Receptionist | reception@careflow.local | Clinic@123 |
| Doctor | meera@careflow.local | Clinic@123 |
| Doctor | arjun@careflow.local | Clinic@123 |
| Patient | patient@careflow.local | Clinic@123 |

These are local-development credentials only. Change them and the JWT secret before exposing the app to any network. Do not enter real patient information into this portfolio build.

## Run without Docker

### Backend

Install Java 21 and Maven 3.9+.

```bash
cd backend
mvn spring-boot:run
```

The backend defaults to PostgreSQL at `localhost:5432`, database `smart_clinic`, user `clinic_user`, password `clinic_password`. Override with `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, and `SPRING_DATASOURCE_PASSWORD`.

### Frontend

Install Node.js 20+.

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

## Useful API routes

- `POST /api/auth/login`
- `GET /api/doctors`
- `GET` / `POST /api/patients`
- `POST /api/appointments/tokens`
- `POST /api/appointments/scheduled`
- `GET /api/appointments/today`
- `GET /api/queue/today`
- `POST /api/queue/{id}/check-in`
- `POST /api/queue/call-next`
- `POST /api/consultations/{appointmentId}/complete`
- `GET /api/prescriptions`

See [API Specification](docs/04-api-documentation/api-specification.md).

## Project structure

```text
smart-clinic-management/
├── backend/                 # Spring Boot application, domain, security, Flyway
├── frontend/                # React + Vite application
├── docs/                    # Requirements, diagrams, API and implementation notes
├── tests/                   # Test strategy
└── docker-compose.yml
```

## Important constraints and safety

This is an internship portfolio MVP, not a certified electronic health record or a production-ready clinical system. Before real use, add clinic-level authorization review, complete audit coverage, encryption/key management, secure QR credentials, backups and recovery testing, monitoring, privacy/legal review and clinician-led validation. The AI assistant must not independently diagnose or prescribe.

WhatsApp Cloud API delivery, PDF prescription output, QR scanning, WebSocket push updates and automated integration testing are not represented as complete features in this build.
