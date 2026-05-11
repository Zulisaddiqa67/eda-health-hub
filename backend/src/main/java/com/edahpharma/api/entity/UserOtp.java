package com.edahpharma.api.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class UserOtp {
    private String phone;
    private String otp;
    private LocalDateTime createdAt;
    private LocalDateTime expiryAt;
    private boolean isUsed;
}
