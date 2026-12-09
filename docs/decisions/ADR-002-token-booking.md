
# ADR-002: Hybrid Token and Appointment Booking

## Status
Accepted

## Context
The clinic needs to support patients booking tokens online
and receptionists booking fixed appointment time slots.

## Decision
The application will support two booking workflows:
1. Patient self-service daily queue tokens.
2. Receptionist-managed scheduled appointments.

Both booking types will enter one common doctor queue.

Scheduled appointments will receive priority near their reserved
appointment time, subject to patient check-in and clinic policy.

## Consequences
- Queue management requires priority-based scheduling.
- Booking types must be distinguishable in the database.
- Estimated waiting time must account for scheduled appointments.
- Appointment slot conflicts must be prevented.
