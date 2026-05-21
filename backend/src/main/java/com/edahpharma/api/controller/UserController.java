package com.edahpharma.api.controller;

import com.edahpharma.api.dto.user.CreateManagerRequest;
import com.edahpharma.api.dto.user.UpdateManagerRequest;
import com.edahpharma.api.dto.user.UserResponse;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/users")
@RequiredArgsConstructor
public class UserController {

    private final UserRepository userRepository;

    private UserResponse toUserResponse(User user) {
        return toUserResponse(user, null);
    }

    private UserResponse toUserResponse(User user, String pharmacyName) {
        return UserResponse.builder()
                .id(user.getId())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .phone(user.getPhone())
                .role(user.getRole())
                .status(user.getStatus())
                .chainId(user.getBranchChainId())
                .pharmacyName(pharmacyName)
                .build();
    }

    private User getAuthenticatedChainAdmin() {
        String requesterPhone = SecurityContextHolder.getContext().getAuthentication().getName();
        User requester = userRepository.findByPhone(requesterPhone)
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user not found."));

        if (requester.getRole() != Role.CHAIN_ADMIN) {
            throw new IllegalArgumentException("Only CHAIN_ADMIN can manage branch managers.");
        }
        return requester;
    }

    @PostMapping("/managers")
    @PreAuthorize("hasRole('CHAIN_ADMIN')")
    public ResponseEntity<UserResponse> createManager(@Valid @RequestBody CreateManagerRequest request) {
        if (userRepository.findByPhone(request.getPhone()).isPresent()) {
            throw new IllegalArgumentException("Phone number already exists.");
        }

        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email already exists.");
        }

        User requester = getAuthenticatedChainAdmin();

        User manager = User.builder()
                .fullName(request.getFullName())
                .phone(request.getPhone())
                .email(request.getEmail())
                .role(Role.BRANCH_ADMIN)
                .status("INACTIVE")
                .passwordHash("")
            .branchChainId(requester.getBranchChainId())
            .createdBy(requester.getId())
                .build();

        User saved = userRepository.save(manager);
        return ResponseEntity.status(HttpStatus.CREATED).body(toUserResponse(saved));
    }

    @GetMapping("/managers/{managerId}")
    @PreAuthorize("hasRole('CHAIN_ADMIN')")
    public ResponseEntity<UserResponse> getManager(@PathVariable String managerId) {
        User requester = getAuthenticatedChainAdmin();
        User manager = userRepository.findByIdAndRoleAndCreatedBy(managerId, Role.BRANCH_ADMIN, requester.getId())
                .orElseThrow(() -> new IllegalArgumentException("Manager not found."));
        return ResponseEntity.ok(toUserResponse(manager));
    }

    @PutMapping("/managers/{managerId}")
    @PreAuthorize("hasRole('CHAIN_ADMIN')")
    public ResponseEntity<UserResponse> updateManager(@PathVariable String managerId, @Valid @RequestBody UpdateManagerRequest request) {
        User requester = getAuthenticatedChainAdmin();
        User manager = userRepository.findByIdAndRoleAndCreatedBy(managerId, Role.BRANCH_ADMIN, requester.getId())
                .orElseThrow(() -> new IllegalArgumentException("Manager not found."));

        userRepository.findByPhone(request.getPhone())
                .filter(existing -> !existing.getId().equals(managerId))
                .ifPresent(existing -> {
                    throw new IllegalArgumentException("Phone number already exists.");
                });

        userRepository.findByEmail(request.getEmail())
                .filter(existing -> !existing.getId().equals(managerId))
                .ifPresent(existing -> {
                    throw new IllegalArgumentException("Email already exists.");
                });

        manager.setFullName(request.getFullName());
        manager.setPhone(request.getPhone());
        manager.setEmail(request.getEmail());
        manager.setCreatedBy(requester.getId());

        User updated = userRepository.save(manager);
        return ResponseEntity.ok(toUserResponse(updated));
    }

    @GetMapping("/branches")
    @PreAuthorize("isAuthenticated()")
    public ResponseEntity<List<UserResponse>> getBranches() {
        String requesterPhone = SecurityContextHolder.getContext().getAuthentication().getName();
        User requester = userRepository.findByPhone(requesterPhone)
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user not found."));

        List<User> managerUsers;
        if (requester.getRole() == Role.CHAIN_ADMIN) {
            managerUsers = userRepository.findAllByRoleAndCreatedBy(Role.BRANCH_ADMIN, requester.getId());
        } else if (requester.getRole() == Role.BRANCH_ADMIN || requester.getRole() == Role.BRANCH_STAFF) {
            managerUsers = userRepository.findAllByRoleAndBranchChainId(Role.BRANCH_ADMIN, requester.getBranchChainId());
        } else if (requester.getRole() == Role.SUPER_ADMIN) {
            managerUsers = userRepository.findAllByRole(Role.BRANCH_ADMIN);
        } else {
            throw new AccessDeniedException("Access Denied");
        }

        List<UserResponse> branches = managerUsers
                .stream()
            .map(user -> toUserResponse(user, userRepository.findAssignedBranchNameByUserId(user.getId()).orElse(null)))
                .collect(Collectors.toList());
        
        return ResponseEntity.ok(branches);
    }
}
