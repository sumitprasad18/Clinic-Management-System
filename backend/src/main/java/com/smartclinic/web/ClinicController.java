package com.smartclinic.web;
import com.smartclinic.service.ClinicService;
import com.smartclinic.web.ApiDtos.*;
import jakarta.validation.Valid;
import java.time.LocalDate;
import java.util.*;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ClinicController {
 private final ClinicService service;
 public ClinicController(ClinicService s){service=s;}

 @GetMapping("/doctors") public List<DoctorView> doctors(){return service.doctors();}

 @GetMapping("/patients")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST')")
 public List<PatientView> patients(){return service.patients();}

 @PostMapping("/patients")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST')")
 public PatientView patient(@Valid @RequestBody PatientCreate r){return service.createPatient(r);}

 @PostMapping("/appointments/tokens")
 @PreAuthorize("hasRole('PATIENT')")
 public QueueView token(@Valid @RequestBody TokenBookingRequest r){return service.bookToken(r);}

 @PostMapping("/appointments/scheduled")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST')")
 public QueueView scheduled(@Valid @RequestBody ScheduledBookingRequest r){return service.createScheduledBooking(r);}

 @GetMapping("/appointments/today")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','DOCTOR')")
 public List<Map<String,Object>> appointmentsToday(){return service.appointmentsToday();}

 @GetMapping("/queue/today")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','DOCTOR')")
 public List<QueueView> today(){return service.queueToday();}

 @GetMapping("/queue")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','DOCTOR')")
 public List<QueueView> byDate(@RequestParam @DateTimeFormat(iso=DateTimeFormat.ISO.DATE) LocalDate date){return service.queueForDate(date);}

 @PostMapping("/queue/{id}/check-in")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST')")
 public CheckInView checkIn(@PathVariable Long id,@Valid @RequestBody CheckInRequest r){return service.checkIn(id,r.method());}

 @PostMapping("/queue/call-next")
 @PreAuthorize("hasRole('DOCTOR')")
 public QueueView callNext(){return service.callNext();}

 @PostMapping("/consultations/{appointmentId}/complete")
 @PreAuthorize("hasRole('DOCTOR')")
 public ConsultationView complete(@PathVariable Long appointmentId,@Valid @RequestBody ConsultationCompleteRequest r){return service.completeConsultation(appointmentId,r);}

 @GetMapping("/prescriptions")
 @PreAuthorize("hasAnyRole('ADMIN','RECEPTIONIST','DOCTOR')")
 public List<Map<String,Object>> prescriptions(){return service.prescriptions();}
}
