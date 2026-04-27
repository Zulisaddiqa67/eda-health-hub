package com.edahpharma.api.dto.auth;

import com.edahpharma.api.entity.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class RegisterRequest {
    private String email;
    private String fullName;
    private String password;
    private String phone;
    private Role role; // Added so users can select to be CLIENT, PHARMACY, DRIVER.
}
