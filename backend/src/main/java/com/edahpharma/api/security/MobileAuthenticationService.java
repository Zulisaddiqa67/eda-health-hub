package com.edahpharma.api.security;

import com.edahpharma.api.dto.auth.AuthenticationResponse;
import com.edahpharma.api.dto.auth.MobileSignupVerifyRequest;
import com.edahpharma.api.dto.otp.SendOtpResponse;
import com.edahpharma.api.dto.otp.VerifyOtpRequest;
import com.edahpharma.api.dto.user.UserResponse;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.repository.UserRepository;
import com.edahpharma.api.service.OtpService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class MobileAuthenticationService {

    private static final String MOBILE_WEB_LOGIN_DUMMY_PASSWORD = "a123123B";

    private final UserRepository userRepository;
    private final OtpService otpService;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public SendOtpResponse sendSignupOtp(String phone) {
        String normalizedPhone = normalizePhone(phone);
        Optional<User> existing = userRepository.findByPhone(normalizedPhone);
        if (existing.isPresent()) {
            throw new IllegalArgumentException("Phone number is already registered. Please login.");
        }

        String prefix = otpService.sendOtp(normalizedPhone);
        return SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build();
    }

    @Transactional
    public AuthenticationResponse verifySignupOtpAndCreateAccount(MobileSignupVerifyRequest request) {
        String phone = normalizePhone(request.getPhone());
        otpService.verifyOtp(phone, request.getDigits());

        Optional<User> existing = userRepository.findByPhone(phone);
        if (existing.isPresent()) {
            throw new IllegalArgumentException("Phone number is already registered. Please login.");
        }

        User user = User.builder()
                .phone(phone)
                .fullName(resolveFullName(request.getFullName()))
                .email(buildAutoEmailForPhone(phone))
            .passwordHash(passwordEncoder.encode(MOBILE_WEB_LOGIN_DUMMY_PASSWORD))
                .role(Role.CLIENT)
                .status("ACTIVE")
                .build();

        user = userRepository.save(user);
        return buildMobileAuthResponse(user);
    }

    public SendOtpResponse sendLoginOtp(String phone) {
        String normalizedPhone = normalizePhone(phone);
        User user = userRepository.findByPhone(normalizedPhone)
                .orElseThrow(() -> new IllegalArgumentException("No account found with this phone number."));

        if (user.getRole() != Role.CLIENT) {
            throw new IllegalArgumentException("This account is not allowed for mobile client login.");
        }
        if (user.getStatus() != null && !"ACTIVE".equalsIgnoreCase(user.getStatus())) {
            throw new IllegalArgumentException("This account is not active.");
        }

        String prefix = otpService.sendOtp(normalizedPhone);
        return SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build();
    }

    public AuthenticationResponse verifyLoginOtp(VerifyOtpRequest request) {
        String phone = normalizePhone(request.getPhone());
        otpService.verifyOtp(phone, request.getDigits());

        User user = userRepository.findByPhone(phone)
                .orElseThrow(() -> new IllegalArgumentException("No account found with this phone number."));

        if (user.getRole() != Role.CLIENT) {
            throw new IllegalArgumentException("This account is not allowed for mobile client login.");
        }
        if (user.getStatus() != null && !"ACTIVE".equalsIgnoreCase(user.getStatus())) {
            throw new IllegalArgumentException("This account is not active.");
        }

        return buildMobileAuthResponse(user);
    }

    private AuthenticationResponse buildMobileAuthResponse(User user) {
        Map<String, Object> extraClaims = new HashMap<>();
        if (user.getBranchChainId() != null && !user.getBranchChainId().isBlank()) {
            extraClaims.put("chainId", user.getBranchChainId().trim());
        }

        String token = jwtService.generateMobileToken(extraClaims, user);
        return AuthenticationResponse.builder()
                .token(token)
                .user(UserResponse.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .fullName(user.getFullName())
                        .phone(user.getPhone())
                        .role(user.getRole())
                        .status(user.getStatus())
                        .chainId(user.getBranchChainId())
                        .build())
                .build();
    }

    private String normalizePhone(String phone) {
        String normalizedPhone = phone != null ? phone.trim() : "";
        if (normalizedPhone.isEmpty()) {
            throw new IllegalArgumentException("Phone number is required.");
        }
        return normalizedPhone;
    }

    private String resolveFullName(String fullName) {
        if (fullName == null || fullName.trim().isEmpty()) {
            return "Client User";
        }
        return fullName.trim();
    }

    private String buildAutoEmailForPhone(String phone) {
        String digits = phone.replaceAll("\\D", "");
        if (digits.isBlank()) {
            digits = UUID.randomUUID().toString().replace("-", "");
        }
        return "client+" + digits + "@mobile.edah.local";
    }
}
