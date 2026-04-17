package com.edahpharma.api.controller;

import com.edahpharma.api.dto.user.UserResponse;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    @GetMapping("/pharmacies")
    public ResponseEntity<List<UserResponse>> getPharmacies() {
        List<UserResponse> pharmacies = userRepository.findAllByRole(Role.PHARMACY_ADMIN)
                .stream()
                .map(user -> UserResponse.builder()
                        .id(user.getId())
                        .email(user.getEmail())
                        .phone(user.getPhone())
                        .role(user.getRole())
                        .status(user.getStatus())
                        .build())
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(pharmacies);
    }
}
