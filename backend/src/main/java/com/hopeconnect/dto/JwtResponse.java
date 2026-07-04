package com.hopeconnect.dto;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;
import java.util.List;

@Getter
@Setter
@AllArgsConstructor
public class JwtResponse {
    private String token;
    private String type = "Bearer";
    private Long id;
    private String email;
    private List<String> roles;
    private String name;

    public JwtResponse(String token, Long id, String email, List<String> roles, String name) {
        this.token = token;
        this.id = id;
        this.email = email;
        this.roles = roles;
        this.name = name;
    }
}
