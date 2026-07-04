package com.hopeconnect.dto;

import lombok.*;
import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UserProfileDto {
    private Long userId;
    private String email;
    private List<String> roles;
    private String name;
    private String photoUrl;
    private String photoPublicId;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String country;
    private String occupation;
    private String bio;
    private boolean verified;
}
