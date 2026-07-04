package com.hopeconnect.repository;

import com.hopeconnect.entity.SupportRequest;
import com.hopeconnect.entity.RequestStatus;
import com.hopeconnect.entity.VerificationStatus;
import com.hopeconnect.entity.UrgencyLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.util.List;

public interface SupportRequestRepository extends JpaRepository<SupportRequest, Long> {
    List<SupportRequest> findByBeneficiaryId(Long beneficiaryId);
    List<SupportRequest> findByStatusAndVerificationStatus(RequestStatus status, VerificationStatus verificationStatus);
    
    @Query("SELECT r FROM SupportRequest r WHERE " +
           "(:categoryId IS NULL OR r.category.id = :categoryId) AND " +
           "(:urgency IS NULL OR r.urgencyLevel = :urgency) AND " +
           "(:status IS NULL OR r.status = :status) AND " +
           "(:verificationStatus IS NULL OR r.verificationStatus = :verificationStatus) AND " +
           "(:search IS NULL OR LOWER(r.title) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(r.description) LIKE LOWER(CONCAT('%', :search, '%')) " +
           "OR LOWER(r.location) LIKE LOWER(CONCAT('%', :search, '%')))")
    List<SupportRequest> searchRequests(
            @Param("categoryId") Long categoryId,
            @Param("urgency") UrgencyLevel urgency,
            @Param("status") RequestStatus status,
            @Param("verificationStatus") VerificationStatus verificationStatus,
            @Param("search") String search);

    long countByStatus(RequestStatus status);
    long countByVerificationStatus(VerificationStatus verificationStatus);
}
