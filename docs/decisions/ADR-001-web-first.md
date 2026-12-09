
# ADR-003: Web-First Development

## Status
Accepted

## Context
The project needs a patient portal and clinic staff dashboards.
A mobile application may be required in the future.

## Decision
Develop a responsive web application first using React.
Use Spring Boot (Java) for the backend and expose reusable REST APIs.

## Consequences
- Backend business logic will remain independent of frontend UI.
- Future mobile clients can use the same APIs.
- Authentication and API contracts must support multiple clients.
