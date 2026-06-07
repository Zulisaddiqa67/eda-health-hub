package com.edahpharma.api.controller;

import com.edahpharma.api.entity.User;
import com.edahpharma.api.model.Branch;
import com.edahpharma.api.model.BranchWithManager;
import com.edahpharma.api.repository.BranchRepository;
import com.edahpharma.api.repository.ChainRepository;
import com.edahpharma.api.repository.UserRepository;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.util.ConfigUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;

import java.util.List;
import java.util.Map;

@RestController
@RequiredArgsConstructor
public class BranchController {

    private final BranchRepository branchRepository;
    private final UserRepository userRepository;
    private final ChainRepository chainRepository;
    private final ConfigUtil configUtil;

    // ──────────────────────────────────────────
    //  Helpers
    // ──────────────────────────────────────────

    private User getAuthenticatedUser() {
        String phone = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByPhone(phone)
                .orElseThrow(() -> new IllegalArgumentException("Authenticated user not found."));
    }

    private User ensureChainForCurrentUser(User user) {
        if (user == null || user.getRole() != Role.CHAIN_ADMIN) {
            return user;
        }
        if (user.getBranchChainId() != null && !user.getBranchChainId().isBlank()) {
            return user;
        }

        String chainId = java.util.UUID.randomUUID().toString();
        String chainName = (user.getFullName() != null && !user.getFullName().isBlank())
                ? user.getFullName().trim() + " Chain"
                : "New Chain";
        chainRepository.createChain(chainId, chainName, user.getId());
        user.setBranchChainId(chainId);
        return userRepository.save(user);
    }

    private String resolveAssignedBranchId(User user) {
        if (user == null) {
            return null;
        }
        if (user.getBranchId() != null && !user.getBranchId().isBlank()) {
            return user.getBranchId();
        }
        return userRepository.findPrimaryBranchIdByUserId(user.getId()).orElse(null);
    }

    private ResponseEntity<Branch> getAssignedBranchResponse(User user) {
        String branchId = resolveAssignedBranchId(user);
        if (branchId == null || branchId.isBlank()) {
            return ResponseEntity.notFound().build();
        }
        return branchRepository.findById(branchId)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    // ──────────────────────────────────────────
    //  Legacy endpoints kept at /api/v1/branch/*
    //  (used by Settings page)
    // ──────────────────────────────────────────

    @GetMapping("/api/v1/branch/all")
    public ResponseEntity<List<Branch>> getAll() {
        return ResponseEntity.ok(branchRepository.findAll());
    }

    @GetMapping("/api/v1/branch/{id}")
    public ResponseEntity<Branch> getById(@PathVariable String id) {
        return branchRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/api/v1/branch/my")
    public ResponseEntity<Branch> getMyBranch() {
        User user = getAuthenticatedUser();
        ResponseEntity<Branch> assignedBranch = getAssignedBranchResponse(user);
        if (assignedBranch.getStatusCode().is2xxSuccessful()) {
            return assignedBranch;
        }
        Branch found = branchRepository.findAll().stream()
                .filter(p -> (user.getEmail() != null && user.getEmail().equals(p.getEmail()))
                          || user.getId().equals(p.getCreatedBy()))
                .findFirst()
                .orElse(null);
        if (found == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(found);
    }

    @PutMapping("/api/v1/branch/{id}")
    public ResponseEntity<Branch> update(@PathVariable String id, @RequestBody Branch branch) {
        branch.setBranchId(id);
        return ResponseEntity.ok(branchRepository.save(branch));
    }

    // ──────────────────────────────────────────
    //  Chain-scoped Pharmacies endpoints
    //  /api/v1/branches
    // ──────────────────────────────────────────

    /** List all pharmacies for the current user's chain. */
    @GetMapping("/api/v1/branches")
    public ResponseEntity<List<BranchWithManager>> listChainBranches() {
        User user = ensureChainForCurrentUser(getAuthenticatedUser());

        if (user.getRole() == Role.BRANCH_ADMIN || user.getRole() == Role.BRANCH_STAFF) {
            String branchId = resolveAssignedBranchId(user);
            if (branchId == null || branchId.isBlank()) {
                return ResponseEntity.ok(List.of());
            }

            return branchRepository.findById(branchId)
                    .map(branch -> {
                        BranchWithManager branchWithManager = branchRepository.findByChainIdWithManager(
                                        branch.getBranchChainId() != null ? branch.getBranchChainId() : "")
                                .stream()
                                .filter(bm -> branchId.equals(bm.getBranch().getBranchId()))
                                .findFirst()
                                .orElse(new BranchWithManager(branch, user.getId(), user.getFullName(), user.getPhone()));
                        return ResponseEntity.ok(List.of(branchWithManager));
                    })
                    .orElse(ResponseEntity.ok(List.of()));
        }

        String chainId = user.getBranchChainId();
        if (chainId == null) {
            return ResponseEntity.ok(List.of());
        }
        branchRepository.assignNullChainBranchesToUserChain(user.getId(), chainId);
        return ResponseEntity.ok(branchRepository.findByChainIdWithManager(chainId));
    }

    @GetMapping("/api/v1/branches/nearby")
    public ResponseEntity<List<Branch>> listNearbyBranches(
            @RequestParam java.math.BigDecimal latitude,
            @RequestParam java.math.BigDecimal longitude,
            @RequestParam(defaultValue = "3") int limit,
            @RequestParam(defaultValue = "25000") double radiusMeters
    ) {
        int safeLimit = Math.max(1, Math.min(limit, 10));
        double safeRadius = resolveNearbyRadiusMeters(radiusMeters);
        return ResponseEntity.ok(branchRepository.findNearby(latitude, longitude, safeRadius, safeLimit));
    }

    private double resolveNearbyRadiusMeters(double requestedRadiusMeters) {
        String configuredRadiusKm = configUtil.getSpecificConfig("PHARMA_RADIUS_CIRCLE_IN_KM", "value");
        if (configuredRadiusKm != null && !configuredRadiusKm.isBlank()) {
            try {
                return new BigDecimal(configuredRadiusKm.trim()).multiply(BigDecimal.valueOf(1000)).doubleValue();
            } catch (NumberFormatException ignored) {
                // Fall back to the requested value if config is malformed.
            }
        }

        return requestedRadiusMeters > 0 ? requestedRadiusMeters : 25000;
    }

    /** Create a new pharmacy branch. */
    @PostMapping("/api/v1/branches")
    public ResponseEntity<BranchWithManager> createBranch(@RequestBody Map<String, Object> body) {
        User user = ensureChainForCurrentUser(getAuthenticatedUser());

        Branch branch = new Branch();
        branch.setBranchName((String) body.get("branchName"));
        branch.setLicenseNumber((String) body.get("licenseNumber"));
        branch.setAddress((String) body.get("address"));
        branch.setCity((String) body.get("city"));
        branch.setProvince((String) body.get("province"));
        branch.setCountry((String) body.get("country"));
        branch.setPhone((String) body.get("phone"));
        branch.setEmail((String) body.get("email"));
        if (body.containsKey("is24Hours")) {
            branch.setIs24Hours(Boolean.parseBoolean(String.valueOf(body.get("is24Hours"))));
        }
        branch.setStatus(body.getOrDefault("status", "active").toString());
        branch.setBranchChainId(user.getBranchChainId());
        branch.setCreatedBy(user.getId());
        if (body.get("latitude") != null) {
            branch.setLatitude(new java.math.BigDecimal(body.get("latitude").toString()));
        }
        if (body.get("longitude") != null) {
            branch.setLongitude(new java.math.BigDecimal(body.get("longitude").toString()));
        }

        Branch saved = branchRepository.save(branch);

        String managerId = (String) body.get("managerId");
        if (managerId != null && !managerId.isBlank()) {
            branchRepository.assignManager(saved.getBranchId(), managerId, user.getId());
            User manager = userRepository.findById(managerId).orElse(null);
            return ResponseEntity.status(HttpStatus.CREATED)
                    .body(new BranchWithManager(saved, managerId,
                            manager != null ? manager.getFullName() : null,
                            manager != null ? manager.getPhone() : null));
        }

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new BranchWithManager(saved, null, null, null));
    }

    /** Get a single pharmacy with manager info. */
    @GetMapping("/api/v1/branches/{id}")
    public ResponseEntity<BranchWithManager> getBranchWithManager(@PathVariable String id) {
        return branchRepository.findById(id)
                .map(b -> {
                    String cid = b.getBranchChainId() != null ? b.getBranchChainId() : "";
                    return branchRepository.findByChainIdWithManager(cid).stream()
                            .filter(bm -> id.equals(bm.getBranch().getBranchId()))
                            .findFirst()
                            .orElse(new BranchWithManager(b, null, null, null));
                })
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    /** Update a pharmacy branch. */
    @PutMapping("/api/v1/branches/{id}")
    public ResponseEntity<BranchWithManager> updateBranch(@PathVariable String id,
                                                           @RequestBody Map<String, Object> body) {
        User user = getAuthenticatedUser();
        Branch branch = branchRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Branch not found."));

        if (body.containsKey("branchName")) branch.setBranchName((String) body.get("branchName"));
        if (body.containsKey("licenseNumber")) branch.setLicenseNumber((String) body.get("licenseNumber"));
        if (body.containsKey("address")) branch.setAddress((String) body.get("address"));
        if (body.containsKey("city")) branch.setCity((String) body.get("city"));
        if (body.containsKey("province")) branch.setProvince((String) body.get("province"));
        if (body.containsKey("country")) branch.setCountry((String) body.get("country"));
        if (body.containsKey("phone")) branch.setPhone((String) body.get("phone"));
        if (body.containsKey("email")) branch.setEmail((String) body.get("email"));
        if (body.containsKey("is24Hours")) {
            branch.setIs24Hours(Boolean.parseBoolean(String.valueOf(body.get("is24Hours"))));
        }
        if (body.containsKey("status")) branch.setStatus((String) body.get("status"));
        if (body.get("latitude") != null) {
            branch.setLatitude(new java.math.BigDecimal(body.get("latitude").toString()));
        }
        if (body.get("longitude") != null) {
            branch.setLongitude(new java.math.BigDecimal(body.get("longitude").toString()));
        }

        branchRepository.save(branch);

        String managerId = (String) body.get("managerId");
        if (managerId != null) {
            if (managerId.isBlank()) {
                branchRepository.unassignManager(id);
            } else {
                branchRepository.assignManager(id, managerId, user.getId());
            }
        }

        User manager = (managerId != null && !managerId.isBlank())
                ? userRepository.findById(managerId).orElse(null)
                : null;

        return ResponseEntity.ok(new BranchWithManager(branch,
                manager != null ? manager.getId() : null,
                manager != null ? manager.getFullName() : null,
                manager != null ? manager.getPhone() : null));
    }

    /** Delete a pharmacy branch (also removes user_branches assignments). */
    @DeleteMapping("/api/v1/branches/{id}")
    public ResponseEntity<Void> deleteBranch(@PathVariable String id) {
        branchRepository.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    /** Deactivate a pharmacy branch. */
    @PatchMapping("/api/v1/branches/{id}/deactivate")
    public ResponseEntity<Void> deactivateBranch(@PathVariable String id) {
        branchRepository.findById(id).ifPresent(b -> {
            b.setStatus("inactive");
            branchRepository.save(b);
        });
        return ResponseEntity.noContent().build();
    }

    /** Activate a pharmacy branch. */
    @PatchMapping("/api/v1/branches/{id}/activate")
    public ResponseEntity<Void> activateBranch(@PathVariable String id) {
        branchRepository.findById(id).ifPresent(b -> {
            b.setStatus("active");
            branchRepository.save(b);
        });
        return ResponseEntity.noContent().build();
    }
}
