# Test and Smoke-Test Plan

The backend includes Spring Boot Test, JUnit 5 and Spring Security Test dependencies. Automated integration tests have not yet been executed in this environment. Use a disposable PostgreSQL test database; H2 alone does not validate PostgreSQL partial indexes and `ON CONFLICT ... RETURNING` token allocation.

## Local smoke-test sequence

1. Start the stack with `docker compose up --build`.
2. Sign in as `admin@careflow.local` / `Admin@123`.
3. Register a patient and create a scheduled appointment for today at a future time.
4. Confirm the new appointment appears in the queue with a daily doctor token.
5. Attempt to create another appointment for the same doctor and overlapping time. The API should return HTTP 409.
6. Sign in as `reception@careflow.local` / `Clinic@123` and check in the patient using the manual check-in action.
7. Sign in as the doctor assigned to the appointment.
8. Call next only after the patient has checked in and the appointment is inside its configured priority window.
9. Complete the consultation and enter clinical notes. Optionally enter one prescription item.
10. Sign in as admin and confirm the patient, queue state and prescription record are visible.

## API checks

- `POST /api/auth/login`
- `POST /api/patients`
- `POST /api/appointments/scheduled`
- `GET /api/appointments/today`
- `GET /api/queue/today`
- `POST /api/queue/{queueEntryId}/check-in`
- `POST /api/queue/call-next`
- `POST /api/consultations/{appointmentId}/complete`
- `GET /api/prescriptions`

## Negative cases

- Invalid login returns 401.
- Missing bearer token returns 401.
- Role mismatch returns 403.
- Past appointment date returns 400.
- Duplicate active booking returns 409.
- Overlapping scheduled appointment returns 409.
- Duplicate check-in returns 409.
- Calling next while a consultation is active returns 409.
- Attempting to check in a booking outside its appointment date returns 409.
