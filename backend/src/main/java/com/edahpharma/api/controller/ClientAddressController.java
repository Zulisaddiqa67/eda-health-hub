package com.edahpharma.api.controller;

import com.edahpharma.api.dto.address.AddressRequest;
import com.edahpharma.api.dto.address.AddressResponse;
import com.edahpharma.api.entity.ClientAddress;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.repository.ClientAddressRepository;
import com.edahpharma.api.repository.UserRepository;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/addresses")
@RequiredArgsConstructor
@PreAuthorize("isAuthenticated()")
public class ClientAddressController {

    private final ClientAddressRepository clientAddressRepository;
    private final UserRepository userRepository;

    private User getAuthenticatedUser() {
        Authentication auth = SecurityContextHolder.getContext().getAuthentication();
        if (auth == null || auth.getName() == null || "anonymousUser".equalsIgnoreCase(auth.getName())) {
            throw new IllegalStateException("User is not authenticated");
        }
        String principal = auth.getName();
        Optional<User> user = userRepository.findByEmail(principal);
        if (user.isEmpty()) {
            user = userRepository.findByPhone(principal);
        }
        return user.orElseThrow(() -> new IllegalArgumentException("Authenticated user not found."));
    }

    private AddressResponse toResponse(ClientAddress address) {
        return AddressResponse.builder()
                .id(address.getId())
                .clientId(address.getClientId())
                .type(address.getType())
                .label(address.getLabel())
                .street(address.getStreet())
                .building(address.getBuilding())
                .floor(address.getFloor())
                .apt(address.getApt())
                .area(address.getArea())
                .city(address.getCity())
                .latitude(address.getLatitude())
                .longitude(address.getLongitude())
                .createdAt(address.getCreatedAt())
                .updatedAt(address.getUpdatedAt())
                .build();
    }

    @GetMapping
    public ResponseEntity<List<AddressResponse>> getAddresses() {
        User user = getAuthenticatedUser();
        List<ClientAddress> addresses = clientAddressRepository.findAllByClientId(user.getId());
        List<AddressResponse> responses = addresses.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(responses);
    }

    @PostMapping
    public ResponseEntity<AddressResponse> saveAddress(@Valid @RequestBody AddressRequest request) {
        User user = getAuthenticatedUser();
        
        ClientAddress address = ClientAddress.builder()
                .clientId(user.getId())
                .type(request.getType())
                .label(request.getLabel())
                .street(request.getStreet())
                .building(request.getBuilding())
                .floor(request.getFloor())
                .apt(request.getApt())
                .area(request.getArea())
                .city(request.getCity())
                .latitude(request.getLatitude())
                .longitude(request.getLongitude())
                .build();
                
        ClientAddress saved = clientAddressRepository.save(address);
        return ResponseEntity.status(HttpStatus.CREATED).body(toResponse(saved));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAddress(@PathVariable String id) {
        User user = getAuthenticatedUser();
        boolean deleted = clientAddressRepository.deleteByIdAndClientId(id, user.getId());
        if (!deleted) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.noContent().build();
    }
}
