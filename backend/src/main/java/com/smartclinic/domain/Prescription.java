package com.smartclinic.domain;
import jakarta.persistence.*;
import java.time.OffsetDateTime;
import java.util.ArrayList;
import java.util.List;
@Entity @Table(name = "prescriptions")
public class Prescription {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
 @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "consultation_id", nullable = false) public Consultation consultation;
 @Column(name = "issued_at", nullable = false) public OffsetDateTime issuedAt = OffsetDateTime.now();
 @Column(columnDefinition = "TEXT") public String notes;
 @OneToMany(mappedBy = "prescription", cascade = CascadeType.ALL, orphanRemoval = true) public List<PrescriptionItem> items = new ArrayList<>();
 public Prescription() {}
}
