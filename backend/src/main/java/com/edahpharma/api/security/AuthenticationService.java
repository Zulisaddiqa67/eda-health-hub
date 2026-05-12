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
import com.edahpharma.api.repository.UserRepository;
import com.edahpharma.api.service.OtpService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final OtpService otpService;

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
         * Step 1: allow only invited BRANCH_ADMIN accounts to continue signup.
         */
    public SendOtpResponse registerWithPhone(PhoneRegisterRequest request) {
                Optional<User> existingUser = userRepository.findByPhone(request.getPhone());

                if (existingUser.isEmpty()) {
                        throw new IllegalArgumentException("Phone number is not invited. Please contact your administrator.");
                }

                User user = existingUser.get();
                if (!canCompleteInvitedBranchAdminSignup(user)) {
                        throw new IllegalArgumentException("This account is not eligible for signup. Please contact support.");
        }

        String prefix = otpService.sendOtp(request.getPhone());
        return SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build();
    }

        /**
         * Step 3: activate an invited BRANCH_ADMIN user after OTP verification.
         */
        @Transactional
        public AuthenticationResponse completeRegistration(CompleteRegistrationRequest request) {
        if (!otpService.isOtpVerified(request.getPhone())) {
            throw new IllegalStateException("Phone number has not been verified. Please complete OTP verification first.");
        }

                User user = userRepository.findByPhone(request.getPhone())
                                .orElseThrow(() -> new IllegalArgumentException("Phone number is not invited. Please contact your administrator."));

                if (!canCompleteInvitedBranchAdminSignup(user)) {
                        throw new IllegalArgumentException("This account is not eligible for signup. Please contact support.");
                }

                user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
                user.setStatus("ACTIVE");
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

        private boolean canCompleteInvitedBranchAdminSignup(User user) {
                if (user == null) {
                        return false;
                }
                boolean isBranchAdmin = user.getRole() == Role.BRANCH_ADMIN;
                boolean isInactive = user.getStatus() != null && "INACTIVE".equalsIgnoreCase(user.getStatus());
                boolean passwordNotSet = user.getPasswordHash() == null || user.getPasswordHash().trim().isEmpty();
                return isBranchAdmin && isInactive && passwordNotSet;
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
