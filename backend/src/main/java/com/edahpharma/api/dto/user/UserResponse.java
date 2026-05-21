package com.edahpharma.api.dto.user;

import com.edahpharma.api.entity.enums.Role;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserResponse {
    private String id;
    private String email;
    private String fullName;
    private String phone;
    private Role role;
    private String status;
    private String chainId;
    private String pharmacyName;
}
