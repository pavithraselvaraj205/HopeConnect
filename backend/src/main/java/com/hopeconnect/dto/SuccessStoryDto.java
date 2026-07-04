package com.hopeconnect.dto;

import lombok.*;
import java.time.LocalDateTime;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class SuccessStoryDto {
    private Long id;
    private Long requestId;
    private String requestTitle;
    private String categoryName;
    private String title;
    private String description;
    private String imageUrl;
    private String imagePublicId;
    private LocalDateTime createdAt;
    private String beneficiaryName;
}
