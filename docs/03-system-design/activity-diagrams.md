
## Activity Diagram 3: Patient Check-in

### Objective
Describe the patient check-in workflow using QR-based
and receptionist-assisted check-in.

### Actors
- Patient
- Receptionist
- Web Application
- Backend API
- Database

### Main Workflow
1. Patient arrives at the clinic.
2. Patient chooses QR or manual check-in.
3. QR check-in validates a booking-specific credential.
4. Manual check-in validates receptionist authorization
   and patient booking.
5. Both workflows invoke the shared backend check-in service.
6. Backend validates booking status, clinic, date and
   check-in eligibility.
7. Database prevents duplicate check-in.
8. Backend records check-in details and updates queue eligibility.
9. Application displays confirmation.

### Alternative Flows
- Invalid or expired QR credential: reject the request.
- Cancelled booking: reject check-in.
- Already checked-in booking: return existing check-in status.
- Unauthorized receptionist: reject the request.
- Database failure: do not report a successful check-in.

### Business Rules
- Only valid confirmed bookings can be checked in.
- Duplicate check-ins are not allowed.
- Check-in must record timestamp, method and actor.
- QR and manual check-in must use the same backend operation.
- Check-in does not bypass doctor queue priority rules.

### Diagram
![Patient Check-in Activity Diagram](diagrams/patient-check-in-activity.png)
