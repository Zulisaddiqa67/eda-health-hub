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
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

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

        var extraClaims = buildExtraClaims(user);
        var jwtToken = jwtService.generateToken(extraClaims, user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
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

    /** Step 1: allow only invited BRANCH_ADMIN accounts to continue signup. */
    public SendOtpResponse registerWithPhone(PhoneRegisterRequest request) {
        String phone = request.getPhone() != null ? request.getPhone().trim() : "";
        if (phone.isEmpty()) {
            throw new IllegalArgumentException("Phone number is required.");
        }

        Optional<User> existingUser = userRepository.findByPhone(phone);
        if (existingUser.isPresent() && !canCompleteInvitedBranchAdminSignup(existingUser.get())) {
            throw new IllegalArgumentException("Phone number is already registered. Please login.");
        }

        String prefix = otpService.sendOtp(phone);
        return SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build();
    }

    /** Step 3: activate an invited BRANCH_ADMIN user after OTP verification. */
    @Transactional
    public AuthenticationResponse completeRegistration(CompleteRegistrationRequest request) {
        String phone = request.getPhone() != null ? request.getPhone().trim() : "";
        if (!otpService.isOtpVerified(phone)) {
            throw new IllegalStateException(
                    "Phone number has not been verified. Please complete OTP verification first.");
        }

        User user = userRepository.findByPhone(phone).orElse(null);
        if (user != null) {
            if (!canCompleteInvitedBranchAdminSignup(user)) {
                throw new IllegalArgumentException("Phone number is already registered. Please login.");
            }

            user.setPasswordHash(passwordEncoder.encode(request.getPassword()));
            user.setStatus("ACTIVE");
            user = ensureChainForChainAdmin(user);
            user = userRepository.save(user);
        } else {
            user = User.builder()
                    .phone(phone)
                    .email(buildAutoEmailForPhone(phone))
                    .fullName("Chain Admin")
                    .passwordHash(passwordEncoder.encode(request.getPassword()))
                    .role(Role.CHAIN_ADMIN)
                    .status("ACTIVE")
                    .build();
            user = userRepository.save(user);
            user = ensureChainForChainAdmin(user);
            user = userRepository.save(user);
        }

        var extraClaims = buildExtraClaims(user);
        var jwtToken = jwtService.generateToken(extraClaims, user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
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

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        String phone = request.getPhone() != null ? request.getPhone().trim() : "";
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(phone, request.getPassword()));

        var user = userRepository.findByPhone(phone)
                .orElseThrow(() -> new org.springframework.security.authentication.BadCredentialsException(
                        "Invalid phone or password"));

        var extraClaims = buildExtraClaims(user);
        var jwtToken = jwtService.generateToken(extraClaims, user);
        return AuthenticationResponse.builder()
                .token(jwtToken)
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

    /** Forgot-password Step 1: verify the phone is registered, then send OTP. */
    public SendOtpResponse forgotPasswordSendOtp(String phone) {
        phone = phone != null ? phone.trim() : "";
        userRepository.findByPhone(phone)
                .orElseThrow(() -> new IllegalArgumentException("No account found with this phone number."));

        String prefix = otpService.sendOtp(phone);
        return SendOtpResponse.builder()
                .letterPrefix(prefix)
                .message("OTP sent successfully.")
                .build();
    }

    /** Forgot-password Step 3: after OTP is verified, update the user's password. */
    public void resetPassword(ResetPasswordRequest request) {
        String phone = request.getPhone() != null ? request.getPhone().trim() : "";
        if (!otpService.isOtpVerified(phone)) {
            throw new IllegalStateException(
                    "Phone number has not been verified. Please complete OTP verification first.");
        }
        userRepository.findByPhone(phone)
                .orElseThrow(() -> new IllegalArgumentException("No account found with this phone number."));
        userRepository.updatePasswordByPhone(phone, passwordEncoder.encode(request.getNewPassword()));
    }

    private Map<String, Object> buildExtraClaims(User user) {
        Map<String, Object> extraClaims = new HashMap<>();
        if (user == null) return extraClaims;

        // Make chainId claim inclusion unambiguous.
        String chainId = user.getBranchChainId();
        if (chainId != null) {
            chainId = chainId.trim();
        }
        if (chainId != null && !chainId.isBlank()) {
            extraClaims.put("chainId", chainId);
        }

        return extraClaims;
    }


    private boolean canCompleteInvitedBranchAdminSignup(User user) {
        if (user == null) {
            return false;
        }
        boolean isBranchAdmin = user.getRole() == Role.BRANCH_ADMIN || user.getRole() == Role.CHAIN_ADMIN;
        boolean isInactive = user.getStatus() != null && "INACTIVE".equalsIgnoreCase(user.getStatus());
        boolean passwordNotSet = user.getPasswordHash() == null || user.getPasswordHash().trim().isEmpty();
        return isBranchAdmin && isInactive && passwordNotSet;
    }

    private String buildAutoEmailForPhone(String phone) {
        String digits = phone.replaceAll("\\D", "");
        if (digits.isEmpty()) {
            digits = String.valueOf(System.currentTimeMillis());
        }
        return "chainadmin+" + digits + "@auto.edah.local";
    }

    private User ensureChainForChainAdmin(User user) {
        if (user == null || user.getRole() != Role.CHAIN_ADMIN) {
            return user;
        }
        if (user.getBranchChainId() != null && !user.getBranchChainId().isBlank()) {
            return user;
        }

        String chainId = java.util.UUID.randomUUID().toString();
        String chainName = buildDefaultChainName(user);
        chainRepository.createChain(chainId, chainName, user.getId());
        user.setBranchChainId(chainId);
        return user;
    }

    private String buildDefaultChainName(User user) {
        if (user.getFullName() != null && !user.getFullName().isBlank()) {
            return user.getFullName().trim() + " Chain";
        }
        String phone = user.getPhone() != null ? user.getPhone().replaceAll("\\D", "") : "";
        if (phone.isBlank()) {
            return "New Chain";
        }
        return "Chain " + phone;
    }
}

