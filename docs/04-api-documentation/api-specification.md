# API Specification

Base URL: `http://localhost:8080/api`

Protected endpoints require `Authorization: Bearer <JWT>`. Login returns a token and user profile. All dates use ISO-8601 (`YYYY-MM-DD`); times use `HH:mm`.

## Authentication

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/auth/login` | Public | Authenticate and receive JWT |

Request: `{"email":"admin@careflow.local","password":"Admin@123"}`

## Clinic data

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/doctors` | Authenticated | List active clinic doctors |
| GET | `/patients` | ADMIN, RECEPTIONIST | List recent clinic patients |
| POST | `/patients` | ADMIN, RECEPTIONIST | Register patient |

Patient request: `{"fullName":"Asha Rai","phone":"+91 9876543210","dateOfBirth":"1998-04-12"}`

## Appointments and queue

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/appointments/tokens` | PATIENT | Book a self-service daily token |
| POST | `/appointments/scheduled` | ADMIN, RECEPTIONIST | Create a fixed-time appointment |
| GET | `/appointments/today` | ADMIN, RECEPTIONIST, DOCTOR | List today's appointments |
| GET | `/queue/today` | ADMIN, RECEPTIONIST, DOCTOR | List today's doctor queues |
| GET | `/queue?date=YYYY-MM-DD` | ADMIN, RECEPTIONIST, DOCTOR | List queues for a date |
| POST | `/queue/{id}/check-in` | ADMIN, RECEPTIONIST | Manual check-in |
| POST | `/queue/call-next` | DOCTOR | Call next eligible checked-in patient |

Scheduled booking request:
`{"patientId":1,"doctorId":1,"appointmentDate":"2026-12-05","scheduledStart":"10:30","scheduledEnd":"11:00"}`

Manual check-in request: `{"method":"MANUAL"}`. QR check-in is not enabled in this release.

## Consultation and prescriptions

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| POST | `/consultations/{appointmentId}/complete` | DOCTOR | Complete active consultation and optionally issue prescription items |
| GET | `/prescriptions` | ADMIN, RECEPTIONIST, DOCTOR | List recent prescription records |

Consultation request:
```json
{
  "clinicalNotes": "Patient consultation notes",
  "prescriptionNotes": "Take medicines as directed",
  "items": [
    {
      "medicineName": "Example medicine",
      "dosage": "As prescribed",
      "frequency": "As prescribed",
      "duration": "As prescribed",
      "instructions": "Follow the clinician's directions"
    }
  ]
}
```

This is a software workflow example, not medical guidance. Only a licensed clinician should enter clinical notes and prescribe medication.

## Error handling

Errors use a JSON body with a `message` field. Common status codes:
- `400`: invalid request or business-rule violation
- `401`: missing/invalid authentication
- `403`: authenticated role is not permitted
- `404`: record not found
- `409`: duplicate booking, overlapping slot, or invalid state transition
- `500`: unexpected server error

## Current API limitations

- Scheduled appointments validate overlapping reserved times but do not yet enforce a configurable weekly doctor schedule or holiday exceptions.
- Queue priority applies to checked-in scheduled appointments within a 10-minute window of their reserved start time. An active consultation is never interrupted.
- Consultation completion stores notes and prescription items. A downloadable PDF document is not yet generated.
- Follow-up notification intent is logged as pending. WhatsApp delivery, retries and provider webhooks require Cloud API credentials and a notification worker.
- QR check-in and WebSocket push updates are not enabled.
