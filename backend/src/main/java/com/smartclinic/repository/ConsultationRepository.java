package com.smartclinic.repository;
import com.smartclinic.domain.Consultation;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;
public interface ConsultationRepository extends JpaRepository<Consultation, Long> {
 Optional<Consultation> findByAppointmentId(Long appointmentId);
}
