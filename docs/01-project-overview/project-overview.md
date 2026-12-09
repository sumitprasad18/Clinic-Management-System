# Project Overview

Smart Clinic Management System (SCMS) is a responsive web application intended to coordinate patient registration, online token booking, receptionist-managed appointments, doctor queues, check-in, consultation records and clinic communication.

The first release targets one clinic. Clinic ownership is represented explicitly in the data model to leave a path for multiple-clinic expansion. The system is a modular monolith built with React and Spring Boot.

## Primary users

- Patient: views doctors and books an online queue token.
- Receptionist: registers patients and checks in booked patients.
- Doctor: reviews a personal daily queue and calls the next patient.
- Administrator: manages the clinic workspace and staff.

## Release boundary

The initial software foundation covers authentication, clinic/doctor seed data, patient profiles, token booking, queue listing and manual check-in. Scheduled appointments, consultation completion, prescription PDFs, WhatsApp delivery, QR credential lifecycle and live WebSocket updates are planned increments.
