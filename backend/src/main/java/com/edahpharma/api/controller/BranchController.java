package com.edahpharma.api.controller;

import com.edahpharma.api.entity.User;
import com.edahpharma.api.model.Branch;
import com.edahpharma.api.repository.BranchRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/branch")
@RequiredArgsConstructor
public class BranchController {

    private final BranchRepository branchRepository;

    @GetMapping("/all")
    public ResponseEntity<List<Branch>> getAll() {
        return ResponseEntity.ok(branchRepository.findAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Branch> getById(@PathVariable String id) {
        return branchRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    private final com.edahpharma.api.repository.UserRepository userRepository;

    @GetMapping("/my")
    public ResponseEntity<Branch> getMyBranch(@AuthenticationPrincipal org.springframework.security.core.userdetails.UserDetails userDetails) {
        System.out.println("getMyBranch called for: " + userDetails.getUsername());
        
        User user = userRepository.findByEmail(userDetails.getUsername())
                .orElse(null);
                
        if (user == null) {
            System.out.println("User not found in DB: " + userDetails.getUsername());
            return ResponseEntity.status(401).build();
        }
        
        if (user.getBranchId() != null) {
            System.out.println("Finding branch by ID: " + user.getBranchId());
            return branchRepository.findById(user.getBranchId())
                    .map(ResponseEntity::ok)
                    .orElse(ResponseEntity.notFound().build());
        }
        
        // Fallback search
        System.out.println("Falling back to search by email: " + user.getEmail() + " or createdBy: " + user.getId());
        Branch found = branchRepository.findAll().stream()
                .filter(p -> user.getEmail().equals(p.getEmail()) || user.getId().equals(p.getCreatedBy()))
                .findFirst()
                .orElse(null);
        
        if (found == null) {
            System.out.println("No branch found for user: " + user.getEmail());
            return ResponseEntity.notFound().build();
        }
        
        System.out.println("Found branch: " + found.getBranchName());
        return ResponseEntity.ok(found);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Branch> update(@PathVariable String id, @RequestBody Branch branch) {
        branch.setBranchId(id);
        return ResponseEntity.ok(branchRepository.save(branch));
    }
}
