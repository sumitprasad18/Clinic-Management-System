package com.smartclinic.repository;
import com.smartclinic.domain.Patient;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface PatientRepository extends JpaRepository<Patient,Long> {
 List<Patient> findTop30ByClinicIdOrderByCreatedAtDesc(Long clinicId);
 Optional<Patient> findByUserId(Long userId);
 Optional<Patient> findByIdAndClinicId(Long id,Long clinicId);
}
