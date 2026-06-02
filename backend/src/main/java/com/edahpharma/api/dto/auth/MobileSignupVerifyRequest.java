package com.edahpharma.api.dto.auth;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class MobileSignupVerifyRequest {
    @NotBlank(message = "Phone number is required")
    private String phone;

    @NotBlank(message = "OTP digits are required")
    @Size(min = 4, max = 4, message = "Please enter exactly 4 digits")
    private String digits;

    private String fullName;
}
