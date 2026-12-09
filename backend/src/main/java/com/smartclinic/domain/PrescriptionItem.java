package com.smartclinic.domain;
import jakarta.persistence.*;
@Entity @Table(name = "prescription_items")
public class PrescriptionItem {
 @Id @GeneratedValue(strategy = GenerationType.IDENTITY) public Long id;
 @ManyToOne(fetch = FetchType.LAZY) @JoinColumn(name = "prescription_id", nullable = false) public Prescription prescription;
 @Column(name = "medicine_name", nullable = false, length = 160) public String medicineName;
 @Column(length = 100) public String dosage;
 @Column(length = 100) public String frequency;
 @Column(length = 100) public String duration;
 @Column(columnDefinition = "TEXT") public String instructions;
 public PrescriptionItem() {}
}
