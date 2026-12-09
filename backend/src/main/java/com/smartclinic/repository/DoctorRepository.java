package com.smartclinic.repository;
import com.smartclinic.domain.Doctor;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface DoctorRepository extends JpaRepository<Doctor,Long> {
 List<Doctor> findByClinicIdAndActiveTrue(Long clinicId);
 Optional<Doctor> findByUserId(Long userId);
 Optional<Doctor> findByIdAndClinicId(Long id,Long clinicId);
}
