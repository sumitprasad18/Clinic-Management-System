package com.smartclinic.repository;
import com.smartclinic.domain.CheckIn;import org.springframework.data.jpa.repository.JpaRepository; public interface CheckInRepository extends JpaRepository<CheckIn,Long>{boolean existsByQueueEntryId(Long id);}
