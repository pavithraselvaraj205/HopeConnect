package com.hopeconnect.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SupportOfferDto {
    private Long id;
    private Long supporterId;
    private String supporterName;
    private Long requestId;
    private String requestTitle;
    private String categoryName;
    private String amountOrItem;
    private String status;
    private String message;
    private LocalDateTime createdAt;
}
