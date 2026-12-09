# Local Deployment

1. Install Docker Desktop.
2. From the repository root, run `docker compose up --build`.
3. Open `http://localhost:5173`.
4. Use seeded demo credentials from the root README.
5. Stop with `docker compose down`; persistent PostgreSQL data remains in the named volume. To reset local demo data, use `docker compose down -v` (this deletes the database volume).

Before deployment to a public host: use HTTPS, replace demo credentials and JWT secret, configure allowed frontend origins, secure database credentials, disable preview mode, add backups/monitoring, and complete a security/privacy review.
