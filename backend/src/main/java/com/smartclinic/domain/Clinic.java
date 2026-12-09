package com.smartclinic.domain;
import jakarta.persistence.*;import java.time.*;
@Entity @Table(name="clinics") public class Clinic { @Id @GeneratedValue(strategy=GenerationType.IDENTITY) public Long id; @Column(nullable=false,length=140) public String name; @Column(length=30) public String phone; @Column(nullable=false,length=60) public String timezone="Asia/Kolkata"; @Column(name="is_active",nullable=false) public boolean active=true; @Column(name="created_at") public OffsetDateTime createdAt=OffsetDateTime.now(); public Clinic(){} public Clinic(String n){name=n;} }
