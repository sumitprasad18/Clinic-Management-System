# ADR-006: Modular Monolith

- **Status:** Accepted
- **Context:** The first release targets one clinic and must be deliverable as a coherent MVP.
- **Decision:** Deploy one Spring Boot application with clear domain modules rather than separate microservices.
- **Consequences:** Easier local development, testing and deployment; module boundaries should be kept explicit to allow future extraction if scale and operational needs justify it.
