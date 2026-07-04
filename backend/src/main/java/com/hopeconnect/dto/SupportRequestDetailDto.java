package com.hopeconnect.dto;

import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SupportRequestDetailDto {
    private Long id;
    
    private Long beneficiaryId;
    private String beneficiaryName;
    private String beneficiaryEmail;
    
    private Long categoryId;
    private String categoryName;
    
    private String title;
    private String description;
    private Double requiredAmount;
    private String requiredItem;
    private String urgencyLevel;
    private String location;
    private String status;
    private String verificationStatus;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    
    private List<DocumentDto> documents;
    private List<OfferDto> offers;

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class DocumentDto {
        private Long id;
        private String docType;
        private String fileUrl;
        private String fileName;
        private LocalDateTime uploadDate;
    }

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class OfferDto {
        private Long id;
        private Long supporterId;
        private String supporterName;
        private String amountOrItem;
        private String status;
        private String message;
        private LocalDateTime createdAt;
    }
}
