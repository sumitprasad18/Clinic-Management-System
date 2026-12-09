# ADR-005: Spring Boot Backend

- **Status:** Accepted
- **Context:** The project needs a maintainable backend for a full-stack software engineering portfolio and the developer wants to work in Java.
- **Decision:** Use Java 21 and Spring Boot 3.4 with Spring Web, Spring Security, JWT, Spring Data JPA, PostgreSQL and Flyway.
- **Alternatives:** FastAPI was considered but is not selected for this project.
- **Consequences:** The backend will use Java domain models and service/repository layers. Python may still be used for separate AI experiments, but not as the SCMS API backend.
