# Testing Strategy

## Backend

- Unit-test token allocation and duplicate-booking rules.
- Repository integration tests against PostgreSQL for unique constraints and transactions.
- Security tests for unauthenticated access and role restrictions.
- Queue tests: check-in once, cancelled/completed bookings cannot check in, active consultation blocks next call.
- API tests for validation and consistent error responses.

## Frontend

- Test login success/failure, navigation and form validation.
- Test loading, empty, error and success states for API-backed screens.
- Test responsive layout and keyboard accessibility.

## Release gate

Do not claim production readiness until the tests above, authorization review, audit logging, backups and deployment checks are complete.
