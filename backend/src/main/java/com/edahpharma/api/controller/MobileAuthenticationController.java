package com.edahpharma.api.controller;

import com.edahpharma.api.dto.auth.AuthenticationResponse;
import com.edahpharma.api.dto.auth.MobileSignupVerifyRequest;
import com.edahpharma.api.dto.auth.PhoneRegisterRequest;
import com.edahpharma.api.dto.otp.SendOtpResponse;
import com.edahpharma.api.dto.otp.VerifyOtpRequest;
import com.edahpharma.api.security.MobileAuthenticationService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1/auth/mobile")
@RequiredArgsConstructor
public class MobileAuthenticationController {

    private final MobileAuthenticationService mobileAuthenticationService;

    @PostMapping("/signup/send-otp")
    public ResponseEntity<SendOtpResponse> sendSignupOtp(
            @Valid @RequestBody PhoneRegisterRequest request
    ) {
        return ResponseEntity.ok(mobileAuthenticationService.sendSignupOtp(request.getPhone()));
    }

    @PostMapping("/signup/verify-otp")
    public ResponseEntity<AuthenticationResponse> verifySignupOtp(
            @Valid @RequestBody MobileSignupVerifyRequest request
    ) {
        return ResponseEntity.ok(mobileAuthenticationService.verifySignupOtpAndCreateAccount(request));
    }

    @PostMapping("/login/send-otp")
    public ResponseEntity<SendOtpResponse> sendLoginOtp(
            @Valid @RequestBody PhoneRegisterRequest request
    ) {
        return ResponseEntity.ok(mobileAuthenticationService.sendLoginOtp(request.getPhone()));
    }

    @PostMapping("/login/verify-otp")
    public ResponseEntity<AuthenticationResponse> verifyLoginOtp(
            @Valid @RequestBody VerifyOtpRequest request
    ) {
        return ResponseEntity.ok(mobileAuthenticationService.verifyLoginOtp(request));
    }
}
