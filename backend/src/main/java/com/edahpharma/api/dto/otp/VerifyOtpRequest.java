package com.edahpharma.api.dto.otp;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.Data;

@Data
public class VerifyOtpRequest {
    @NotBlank
    private String phone;

    @NotBlank
    @Size(min = 4, max = 4, message = "Please enter exactly 4 digits")
    private String digits; // Only the 4-digit part entered by the user
}
