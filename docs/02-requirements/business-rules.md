
# Business Rules — Smart Clinic Management System

## 1. Clinic Management

BR-001: Each clinic must have its own clinic profile.
BR-002: Each clinic can register multiple doctors and receptionists.
BR-003: Each doctor must have an independent daily queue.
BR-004: Clinic operating hours and booking capacity must be configurable.

## 2. Online Token Booking

BR-005: Patients can book daily queue tokens online.
BR-006: Token numbers are sequential for each doctor and clinic date.
BR-007: Token numbers start from 001 each clinic day.
BR-008: The system must enforce unique token allocation.
BR-009: A patient cannot have duplicate active bookings for the same doctor and date.
BR-010: Booking must stop when daily capacity is reached.
BR-011: Cancelled bookings must not be treated as active queue entries.

## 3. Receptionist Appointment Booking

BR-012: Receptionists can create appointments for patients.
BR-013: Receptionists can select a doctor, date and available time slot.
BR-014: Appointment slots must respect doctor availability.
BR-015: The system must prevent double-booking of appointment slots.
BR-016: Appointment confirmation must be recorded in the database.
BR-017: Patients must receive booking confirmation.

## 4. Hybrid Queue Management

BR-018: Online tokens and scheduled appointments belong to one common doctor queue.
BR-019: An active consultation cannot be interrupted.
BR-020: Scheduled appointments receive priority during their configured priority window.
BR-021: Scheduled patients must check in to become eligible for priority.
BR-022: Patients outside their priority window remain in the common queue.
BR-023: Online token patients follow queue order when no scheduled appointment is due.
BR-024: The doctor controls the next-patient calling process.
BR-025: Queue positions must be recalculated after relevant queue changes.
BR-026: All queue status changes must be recorded.

## 5. Patient Notifications

BR-027: Patients receive WhatsApp booking confirmation.
BR-028: Patients receive queue progress notifications.
BR-029: Patients receive an advance notification when their estimated wait approaches 15 minutes.
BR-030: Duplicate notifications must be prevented.
BR-031: Failed notifications must be logged and retried safely.

## 6. Digital Prescriptions

BR-032: Only authorized doctors can create prescriptions.
BR-033: Prescriptions must be linked to a patient and consultation.
BR-034: Prescriptions must be available as downloadable PDFs.
BR-035: Prescription access must be restricted to authorized users.

## 7. Follow-up Reminders

BR-036: Follow-up reminders are scheduled seven days after a completed consultation.
BR-037: Reminders must be linked to the original consultation.
BR-038: Failed reminders must be logged.
BR-039: Cancelled or superseded follow-ups must not trigger obsolete reminders.

## 8. AI Assistant

BR-040: AI must not independently diagnose patients.
BR-041: AI must not independently prescribe medicines.
BR-042: AI must respect patient data access permissions.
BR-043: Medical emergencies must be directed to appropriate human medical assistance.


# Patient Check-in Business Rules

BR-044: Patients can check in through QR code or receptionist assistance.

BR-045: Both check-in methods must use the same backend validation logic.

BR-046: A patient must have a valid confirmed booking to check in.

BR-047: A patient cannot check in for a cancelled or completed booking.

BR-048: Duplicate check-in attempts must not create duplicate queue entries.

BR-049: The system must record the check-in timestamp.

BR-050: QR check-in tokens must not expose patient personal or medical information.

BR-051: QR check-in must be restricted to the appropriate clinic and booking date.

BR-052: Only authorized receptionists can manually check in patients.

BR-053: Successful check-in must update the patient's queue eligibility.

BR-054: The system must record the check-in method and initiating actor.

BR-055: Failed check-in attempts must return an appropriate error.

BR-056: Check-in must not allow a patient to bypass appointment priority rules.
