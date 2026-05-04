package com.edahpharma.api.security;

import com.edahpharma.api.dto.auth.AuthenticationRequest;
import com.edahpharma.api.dto.auth.AuthenticationResponse;
import com.edahpharma.api.dto.auth.RegisterRequest;
import com.edahpharma.api.dto.user.UserResponse;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthenticationService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;

    public AuthenticationResponse register(RegisterRequest request) {
        // Enforce rule: Only Super Admin can create other Super Admin accounts.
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
                .role(request.getRole() != null ? request.getRole() : Role.CLIENT) // Default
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

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getPhone(),
                        request.getPassword()
                )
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
}
