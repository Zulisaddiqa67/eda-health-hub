package com.edahpharma.api.security;

import com.edahpharma.api.dto.auth.AuthenticationRequest;
import com.edahpharma.api.dto.auth.AuthenticationResponse;
import com.edahpharma.api.dto.auth.CompleteRegistrationRequest;
import com.edahpharma.api.dto.auth.PhoneRegisterRequest;
import com.edahpharma.api.dto.auth.RegisterRequest;
import com.edahpharma.api.dto.auth.ResetPasswordRequest;
import com.edahpharma.api.dto.otp.SendOtpResponse;
import com.edahpharma.api.dto.user.UserResponse;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.repository.ChainRepository;
import com.edahpharma.api.repository.UserRepository;
import com.edahpharma.api.service.OtpService;
import com.edahpharma.api.util.UuidUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final OtpService otpService;
        private final ChainRepository chainRepository;

    public AuthenticationResponse register(RegisterRequest request) {
        // Only authenticated SUPER_ADMIN can create another SUPER_ADMIN.
        if (request.getRole() == Role.SUPER_ADMIN) {
            boolean isCurrentUserAdmin = false;
            var authentication = SecurityContextHolder.getContext().getAuthentication();
            if (authentication != null && authentication.isAuthenticated()) {
                isCurrentUserAdmin = authentication.getAuthorities().stream()
                        .anyMatch(a -> a.getAuthority().equals("SUPER_ADMIN"));
            }

            if (!isCurrentUserAdmin) {
                throw new AccessDeniedException("Only existing administrators can create a new SUPER_ADMIN account.");
            }
        }

        var user = User.builder()
                .email(request.getEmail())
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .fullName(request.getFullName())
                .phone(request.getPhone())
                .role(request.getRole() != null ? request.getRole() : Role.CLIENT)
                .status("ACTIVE")
                .build();

        user = userRepository.save(user);

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .user(UserResponse.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .fullName(user.getFullName())
                        .phone(user.getPhone())
                        .role(user.getRole())
                        .status(user.getStatus())
                        .build())
                .build();
    }

    /**
     * Step 1: validate the phone is not already registered and send OTP.
     * The users table is NOT touched in this step.
     */
    public SendOtpResponse registerWithPhone(PhoneRegisterRequest request) {
        if (userRepository.findByPhone(request.getPhone()).isPresent()) {
            throw new IllegalArgumentException("A user with this phone number already exists.");
        }

        String prefix = otpService.sendOtp(request.getPhone());
        return SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build();
    }

    /**
     * Step 3: create the user after OTP has been verified.
     */
        @Transactional
        public AuthenticationResponse completeRegistration(CompleteRegistrationRequest request) {
        if (!otpService.isOtpVerified(request.getPhone())) {
            throw new IllegalStateException("Phone number has not been verified. Please complete OTP verification first.");
        }

        if (userRepository.findByPhone(request.getPhone()).isPresent()) {
            throw new IllegalArgumentException("A user with this phone number already exists.");
        }

        // Placeholder email to satisfy NOT NULL UNIQUE constraint.
        String placeholderEmail = request.getPhone().replaceAll("[^0-9]", "") + "@edah.placeholder";
        String chainId = UuidUtil.generateUuid36();

        var user = User.builder()
                .email(placeholderEmail)
                .passwordHash(passwordEncoder.encode(request.getPassword()))
                .phone(request.getPhone())
                .role(Role.CHAIN_ADMIN)
                .branchChainId(chainId)
                .status("ACTIVE")
                .build();

        user = userRepository.save(user);
        chainRepository.createChain(chainId, "Chain " + request.getPhone(), user.getId());

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .user(UserResponse.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .fullName(user.getFullName())
                        .phone(user.getPhone())
                        .role(user.getRole())
                        .status(user.getStatus())
                        .build())
                .build();
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(request.getPhone(), request.getPassword())
        );

        var user = userRepository.findByPhone(request.getPhone())
                .orElseThrow(() -> new org.springframework.security.authentication.BadCredentialsException("Invalid phone or password"));

        var jwtToken = jwtService.generateToken(user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
                .user(UserResponse.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .fullName(user.getFullName())
                        .phone(user.getPhone())
                        .role(user.getRole())
                        .status(user.getStatus())
                        .build())
                .build();
    }

    /**
     * Forgot-password Step 1: verify the phone is registered, then send OTP.
     */
    public SendOtpResponse forgotPasswordSendOtp(String phone) {
        userRepository.findByPhone(phone)
                .orElseThrow(() -> new IllegalArgumentException("No account found with this phone number."));
        String prefix = otpService.sendOtp(phone);
        return SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build();
    }

    /**
     * Forgot-password Step 3: after OTP is verified, update the user's password.
     */
    public void resetPassword(ResetPasswordRequest request) {
        if (!otpService.isOtpVerified(request.getPhone())) {
            throw new IllegalStateException("Phone number has not been verified. Please complete OTP verification first.");
        }
        userRepository.findByPhone(request.getPhone())
                .orElseThrow(() -> new IllegalArgumentException("No account found with this phone number."));
        userRepository.updatePasswordByPhone(request.getPhone(), passwordEncoder.encode(request.getNewPassword()));
    }
}
