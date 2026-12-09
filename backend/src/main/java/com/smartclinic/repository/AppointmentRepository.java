package com.smartclinic.repository;
import com.smartclinic.domain.*;
import java.time.*;
import java.util.*;
import org.springframework.data.jpa.repository.JpaRepository;
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
 boolean existsByPatientIdAndDoctorIdAndAppointmentDateAndBookingTypeAndStatusIn(Long patientId, Long doctorId, LocalDate date, BookingType type, Collection<AppointmentStatus> statuses);
 List<Appointment> findByAppointmentDateOrderByCreatedAtAsc(LocalDate date);
 List<Appointment> findByDoctorIdAndAppointmentDate(Long doctorId, LocalDate date);
 List<Appointment> findByAppointmentDateBetweenOrderByAppointmentDateAscScheduledStartAsc(LocalDate from, LocalDate to);
 boolean existsByDoctorIdAndAppointmentDateAndStatusInAndScheduledStartLessThanAndScheduledEndGreaterThan(Long doctorId, LocalDate date, Collection<AppointmentStatus> statuses, LocalTime end, LocalTime start);
}
