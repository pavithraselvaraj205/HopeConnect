package com.hopeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SupportRequestCreateDto {
    @NotBlank(message = "Title is required")
    private String title;

    @NotBlank(message = "Description is required")
    private String description;

    @NotNull(message = "Category is required")
    private Long categoryId;

    private Double requiredAmount;

    private String requiredItem;

    @NotBlank(message = "Urgency level is required")
    private String urgencyLevel; // LOW, MEDIUM, HIGH, CRITICAL

    @NotBlank(message = "Location is required")
    private String location;
}
