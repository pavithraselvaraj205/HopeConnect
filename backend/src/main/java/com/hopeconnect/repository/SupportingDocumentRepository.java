package com.hopeconnect.repository;

import com.hopeconnect.entity.SupportingDocument;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SupportingDocumentRepository extends JpaRepository<SupportingDocument, Long> {
    List<SupportingDocument> findBySupportRequestId(Long supportRequestId);
}
