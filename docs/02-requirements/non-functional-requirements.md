# Non-Functional Requirements

- **Security:** authenticate users, apply role-based access, hash passwords, keep secrets outside source control, and restrict patient data by clinic and role.
- **Privacy:** collect only necessary data; do not place medical information in QR payloads or notification previews.
- **Consistency:** allocate tokens and change queue states transactionally; enforce uniqueness in PostgreSQL.
- **Reliability:** booking persistence must not depend on successful notification delivery.
- **Usability:** responsive layouts for desktop, tablet and mobile; clear queue and booking status.
- **Maintainability:** modular monolith, layered backend, migrations, automated tests and documented API contracts.
- **Performance:** paginated patient/search endpoints and indexed doctor/date queue queries as data volume grows.
- **Auditability:** record sensitive actions and queue state transitions before production use.
- **Recovery:** establish encrypted backups, retention policy and tested restoration procedures before real deployment.
