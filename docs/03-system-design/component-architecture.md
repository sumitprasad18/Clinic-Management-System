# Component Architecture

- **Frontend:** route/page navigation, forms, dashboard widgets and API client.
- **Security:** JWT authentication, password hashing, request authorization and CORS.
- **Patient module:** patient profile and patient-account association.
- **Appointment module:** booking type, date, doctor and patient association.
- **Queue module:** token assignment, daily queue lookup and next-patient transition.
- **Check-in module:** manual/QR method validation and duplicate prevention.
- **Persistence:** JPA entities/repositories and Flyway SQL migrations.
- **Integration adapters (future):** WhatsApp, PDF generation, WebSocket events and AI assistant.
