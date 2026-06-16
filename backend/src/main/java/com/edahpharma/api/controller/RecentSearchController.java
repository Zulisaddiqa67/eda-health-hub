package com.edahpharma.api.controller;

import com.edahpharma.api.dto.product.ProductResponse;
import com.edahpharma.api.service.RecentSearchService;
import com.edahpharma.api.repository.UserRepository;
import com.edahpharma.api.entity.User;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/v1/recent-searches")
@RequiredArgsConstructor
public class RecentSearchController {

    private final RecentSearchService recentSearchService;
    private final UserRepository userRepository;

    @GetMapping
    public ResponseEntity<List<ProductResponse>> getRecentSearches(@RequestParam("userId") String userId, @RequestParam(value = "limit", defaultValue = "10") int limit) {
        if (userId == null || userId.isBlank()) return ResponseEntity.ok(List.of());
        return ResponseEntity.ok(recentSearchService.getRecentSearchesForUser(userId, limit));
    }

    @PostMapping
    public ResponseEntity<Void> saveRecentSearch(@RequestBody java.util.Map<String, String> body) {
        String productId = body.get("productId");
        String userId = body.get("userId");
        
        // If no userId in body, resolve from authenticated principal
        if ((userId == null || userId.isBlank())) {
            Authentication auth = SecurityContextHolder.getContext().getAuthentication();
            if (auth != null && auth.getName() != null && !"anonymousUser".equalsIgnoreCase(auth.getName())) {
                String principal = auth.getName();
                // Principal is typically email or phone; look up the actual user UUID
                Optional<User> user = userRepository.findByEmail(principal);
                if (user.isEmpty()) {
                    user = userRepository.findByPhone(principal);
                }
                if (user.isPresent()) {
                    userId = user.get().getId();
                }
            }
        }
        
        if (userId == null || userId.isBlank() || productId == null || productId.isBlank()) {
            return ResponseEntity.badRequest().build();
        }
        recentSearchService.saveRecentSearch(userId, productId);
        return ResponseEntity.ok().build();
    }
}
