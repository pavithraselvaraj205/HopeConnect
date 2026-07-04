package com.hopeconnect.dto;

import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProfileUpdateDto {
    private String name;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String country;
    private String occupation;
    private String bio;
}
