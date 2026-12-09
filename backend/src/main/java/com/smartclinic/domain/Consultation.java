package com.smartclinic.domain;
import jakarta.persistence.*;
import java.time.OffsetDateTime;
@Entity @Table(name = "consultations")
public class Consultation {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
 @OneToOne(fetch = FetchType.LAZY) @JoinColumn(name = "appointment_id", nullable = false, unique = true) public Appointment appointment;
 @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "doctor_id", nullable = false) public Doctor doctor;
 @Column(name = "started_at", nullable = false) public OffsetDateTime startedAt = OffsetDateTime.now();
 @Column(name = "ended_at") public OffsetDateTime endedAt;
 @Column(name = "clinical_notes", columnDefinition = "TEXT") public String clinicalNotes;
 @Column(nullable = false, length = 30) public String status = "IN_PROGRESS";
 public Consultation() {}
}
