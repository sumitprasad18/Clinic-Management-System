package com.smartclinic.repository;
import com.smartclinic.domain.Prescription;
import java.util.List;
import org.springframework.data.jpa.repository.JpaRepository;
public interface PrescriptionRepository extends JpaRepository<Prescription, Long> {
 List<Prescription> findTop50ByOrderByIssuedAtDesc();
}
