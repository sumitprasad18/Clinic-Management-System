package com.smartclinic.repository;
import com.smartclinic.domain.AppUser;import java.util.*;import org.springframework.data.jpa.repository.JpaRepository; public interface UserRepository extends JpaRepository<AppUser,Long>{Optional<AppUser> findByEmail(String email);}
