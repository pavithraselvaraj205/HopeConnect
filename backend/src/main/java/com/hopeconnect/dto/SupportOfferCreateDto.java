package com.hopeconnect.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class SupportOfferCreateDto {
    @NotBlank(message = "Amount or item offered is required")
    private String amountOrItem;

    private String message;
}
