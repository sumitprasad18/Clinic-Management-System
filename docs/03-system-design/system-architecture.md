# System Architecture

SCMS uses a **modular monolith**. The React application communicates with a Spring Boot REST API. The API applies authentication/authorization and delegates domain operations to service classes. Spring Data JPA persists data to PostgreSQL. Flyway manages schema changes.

```text
Browser (React + Vite)
        | HTTPS / JSON + JWT
        v
Spring Boot REST API
  | Auth / Security
  | Patient + Appointment modules
  | Queue + Check-in modules
  | Consultation + Prescription (planned)
        | Spring Data JPA
        v
PostgreSQL

Future adapters: WhatsApp Cloud API, PDF storage, Redis workers, WebSockets
```

The initial deployment can run through Docker Compose. External messaging and AI services are not enabled by default.
