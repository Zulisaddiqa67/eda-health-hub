package com.edahpharma.api.controller;

import com.edahpharma.api.entity.User;
import com.edahpharma.api.model.Pharmacy;
import com.edahpharma.api.repository.PharmacyRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/pharmacy")
@RequiredArgsConstructor
public class PharmacyController {

    private final PharmacyRepository pharmacyRepository;

    @GetMapping("/all")
    public ResponseEntity<List<Pharmacy>> getAll() {
        return ResponseEntity.ok(pharmacyRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Pharmacy> getById(@PathVariable String id) {
        return pharmacyRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    private final com.edahpharma.api.repository.UserRepository userRepository;

    @GetMapping("/my")
    public ResponseEntity<Pharmacy> getMyPharmacy(@AuthenticationPrincipal org.springframework.security.core.userdetails.UserDetails userDetails) {
        System.out.println("getMyPharmacy called for: " + userDetails.getUsername());
        
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElse(null);
                
        if (user == null) {
            System.out.println("User not found in DB: " + userDetails.getUsername());
            return ResponseEntity.status(401).build();
        }
        
        if (user.getPharmacyId() != null) {
            System.out.println("Finding pharmacy by ID: " + user.getPharmacyId());
            return pharmacyRepository.findById(user.getPharmacyId())
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        
        // Fallback search
        System.out.println("Falling back to search by email: " + user.getEmail() + " or createdBy: " + user.getId());
        Pharmacy found = pharmacyRepository.findAll().stream()
                .filter(p -> user.getEmail().equals(p.getEmail()) || user.getId().equals(p.getCreatedBy()))
                .findFirst()
                .orElse(null);
        
        if (found == null) {
            System.out.println("No pharmacy found for user: " + user.getEmail());
            return ResponseEntity.notFound().build();
        }
        
        System.out.println("Found pharmacy: " + found.getPharmacyName());
        return ResponseEntity.ok(found);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Pharmacy> update(@PathVariable String id, @RequestBody Pharmacy pharmacy) {
        pharmacy.setPharmacyId(id);
        return ResponseEntity.ok(pharmacyRepository.save(pharmacy));
    }
}
