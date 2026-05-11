package com.edahpharma.api.controller;

import com.edahpharma.api.dto.otp.SendOtpRequest;
import com.edahpharma.api.dto.otp.SendOtpResponse;
import com.edahpharma.api.dto.otp.VerifyOtpRequest;
import com.edahpharma.api.service.OtpService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth/otp")
@RequiredArgsConstructor
public class OtpController {

    private final OtpService otpService;

    /**
     * POST /api/v1/auth/otp/send
     * Generates and stores an OTP for the user. Returns the letter prefix for pre-filling.
     * Also used for resend — calling again replaces the existing OTP.
     */
    @PostMapping("/send")
    public ResponseEntity<SendOtpResponse> send(@Valid @RequestBody SendOtpRequest request) {
        String prefix = otpService.sendOtp(request.getPhone());
        return ResponseEntity.ok(SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build());
    }

    /**
     * POST /api/v1/auth/otp/verify
     * Verifies the 4-digit portion entered by the user.
     */
    @PostMapping("/verify")
    public ResponseEntity<Map<String, String>> verify(@Valid @RequestBody VerifyOtpRequest request) {
        otpService.verifyOtp(request.getPhone(), request.getDigits());
        return ResponseEntity.ok(Map.of("message", "OTP verified successfully."));
    }
}
