# Implementation Status

Last updated: December 2026

## Working MVP scope

- React/Vite clinic dashboard with preview mode and authenticated API mode.
- Spring Boot 3 / Java 21 modular monolith.
- JWT login and role guards for admin, receptionist, doctor and patient.
- PostgreSQL persistence with Flyway migrations.
- Seeded local clinic, demo accounts and two doctors.
- Patient registration for receptionist/admin.
- Patient self-service online token endpoint for a linked patient account.
- Receptionist-created fixed-time appointments with overlapping-slot prevention.
- Atomic per-doctor/per-date token counter in PostgreSQL.
- Daily queue listing and manual check-in with actor/method/time recorded.
- Doctor call-next workflow that prevents a second active consultation and gives a checked-in scheduled booking priority inside the agreed 10-minute window.
- Consultation completion and optional prescription item persistence.
- Follow-up reminder intent recorded in notification log with an idempotency key.
- Audit records for patient creation, booking, check-in and consultation lifecycle.
- Docker Compose local-development configuration and editable Draw.io diagrams.

## Not included / needs external configuration

- PDF prescription generation and secure document storage.
- WhatsApp Cloud API send/receive integration, delivery webhooks and retry worker.
- QR check-in credentials, expiry/replay controls and scanner UI.
- WebSocket live queue push; current UI refreshes data after actions.
- Configurable doctor weekly schedules, clinic holidays and leave exceptions.
- Appointment cancellation/no-show administration screens.
- Full patient self-service registration/account linking and patient portal.
- Automated integration tests against a running PostgreSQL service.
- Production deployment, monitoring, backup/restore drills, secrets management and privacy/legal review.

## Validation notes

The build environment used to assemble this project did not have Maven or Docker installed and did not have the frontend dependencies cached. Therefore, the application has not been compiled or exercised end-to-end here. Run the verification steps in the README on a machine with Docker Desktop or Java/Maven/Node installed before presenting it as a tested deployment.
