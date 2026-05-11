package com.edahpharma.api.controller;

import com.edahpharma.api.dto.auth.AuthenticationRequest;
import com.edahpharma.api.dto.auth.AuthenticationResponse;
import com.edahpharma.api.dto.auth.CompleteRegistrationRequest;
import com.edahpharma.api.dto.auth.PhoneRegisterRequest;
import com.edahpharma.api.dto.auth.RegisterRequest;
import com.edahpharma.api.dto.auth.ResetPasswordRequest;
import com.edahpharma.api.dto.otp.SendOtpResponse;
import com.edahpharma.api.security.AuthenticationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
public class AuthenticationController {

    private final AuthenticationService service;

    @PostMapping("/register")
    public ResponseEntity<AuthenticationResponse> register(
            @RequestBody RegisterRequest request
    ) {
        return ResponseEntity.ok(service.register(request));
    }

    /**
     * Step 1: Submit phone number → stored in user_otp only, returns OTP letter prefix.
     * No user record is created yet.
     */
    @PostMapping("/register/phone")
    public ResponseEntity<SendOtpResponse> registerWithPhone(
            @Valid @RequestBody PhoneRegisterRequest request
    ) {
        return ResponseEntity.ok(service.registerWithPhone(request));
    }

    /**
     * Step 3: After OTP is verified, submit password → user record is created in users table.
     */
    @PostMapping("/complete-registration")
    public ResponseEntity<AuthenticationResponse> completeRegistration(
            @Valid @RequestBody CompleteRegistrationRequest request
    ) {
        return ResponseEntity.ok(service.completeRegistration(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthenticationResponse> authenticate(
            @RequestBody AuthenticationRequest request
    ) {
        return ResponseEntity.ok(service.authenticate(request));
    }

    /**
     * Forgot-password Step 1: verify phone is registered, send OTP. Returns letter prefix.
     */
    @PostMapping("/forgot-password/send-otp")
    public ResponseEntity<SendOtpResponse> forgotPasswordSendOtp(
            @Valid @RequestBody PhoneRegisterRequest request
    ) {
        return ResponseEntity.ok(service.forgotPasswordSendOtp(request.getPhone()));
    }

    /**
     * Forgot-password Step 3: after OTP is verified, reset the password.
     */
    @PostMapping("/forgot-password/reset")
    public ResponseEntity<Map<String, String>> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request
    ) {
        service.resetPassword(request);
        return ResponseEntity.ok(Map.of("message", "Password reset successfully."));
    }
}

