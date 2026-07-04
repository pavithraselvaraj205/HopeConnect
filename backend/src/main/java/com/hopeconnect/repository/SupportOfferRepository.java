package com.hopeconnect.repository;

import com.hopeconnect.entity.SupportOffer;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportOfferRepository extends JpaRepository<SupportOffer, Long> {
    List<SupportOffer> findBySupporterId(Long supporterId);
    List<SupportOffer> findBySupportRequestId(Long supportRequestId);
}
