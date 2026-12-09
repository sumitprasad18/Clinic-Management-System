package com.smartclinic.web;
import jakarta.validation.constraints.*;
import java.time.*;

public class ApiDtos {
 public record LoginRequest(@Email @NotBlank String email,@NotBlank String password) {}
 public record UserView(Long id,String name,String email,String role) {}
 public record LoginResponse(String token,UserView user) {}
 public record TokenBookingRequest(@NotNull Long doctorId,@NotNull LocalDate appointmentDate) {}
 public record ScheduledBookingRequest(@NotNull Long patientId,@NotNull Long doctorId,@NotNull LocalDate appointmentDate,@NotNull LocalTime scheduledStart,@NotNull LocalTime scheduledEnd) {}
 public record CheckInRequest(@NotBlank String method) {}
 public record QueueView(Long id,Long appointmentId,int tokenNumber,String patientName,String doctorName,String bookingType,String status,LocalDate queueDate,OffsetDateTime createdAt) {}
 public record PatientCreate(@NotBlank String fullName,@NotBlank String phone,LocalDate dateOfBirth) {}
 public record DoctorView(Long id,String name,String specialty,String room,int dailyCapacity) {}
 public record PatientView(Long id,String fullName,String phone,LocalDate dateOfBirth) {}
 public record CheckInView(Long id,Long queueEntryId,String method,OffsetDateTime checkedInAt) {}
 public record PrescriptionItemRequest(@NotBlank String medicineName,String dosage,String frequency,String duration,String instructions) {}
 public record ConsultationCompleteRequest(@NotBlank String clinicalNotes,String prescriptionNotes,java.util.List<PrescriptionItemRequest> items) {}
 public record ConsultationView(Long id,Long appointmentId,String status,OffsetDateTime startedAt,OffsetDateTime endedAt) {}
}
