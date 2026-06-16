package com.edahpharma.api.controller;

import com.edahpharma.api.dto.cart.CartItemRequest;
import com.edahpharma.api.dto.cart.CartItemResponse;
import com.edahpharma.api.dto.cart.UpdateCartItemQuantityRequest;
import com.edahpharma.api.entity.CartItem;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.repository.UserRepository;
import com.edahpharma.api.service.CartService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/cart")
@RequiredArgsConstructor
@PreAuthorize("isAuthenticated()")
public class CartController {

    private final CartService cartService;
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

    private CartItemResponse toResponse(CartItem item) {
        return CartItemResponse.builder()
                .productId(item.getProductId())
                .pharmacyId(item.getPharmacyId())
                .price(item.getPrice())
                .quantity(item.getQuantity())
                .productName(item.getProductName())
                .packSize(item.getPackSize())
                .rxRequired(item.isPrescriptionRequired())
                .imageUrl(item.getImageUrl())
                .brandName(item.getBrandName())
                .branchName(item.getBranchName())
                .build();
    }

    @GetMapping
    public ResponseEntity<List<CartItemResponse>> getCart() {
        User user = getAuthenticatedUser();
        List<CartItem> cartItems = cartService.getCart(user.getId());
        List<CartItemResponse> response = cartItems.stream()
                .map(this::toResponse)
                .collect(Collectors.toList());
        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<Void> addToCart(@Valid @RequestBody CartItemRequest request) {
        User user = getAuthenticatedUser();
        cartService.addToCart(
                user.getId(),
                request.getProductId(),
                request.getPharmacyId(),
                request.getPrice(),
                request.getQuantity()
        );
        return ResponseEntity.ok().build();
    }

    @PutMapping("/quantity")
    public ResponseEntity<Void> updateQuantity(@Valid @RequestBody UpdateCartItemQuantityRequest request) {
        User user = getAuthenticatedUser();
        cartService.updateQuantity(
                user.getId(),
                request.getProductId(),
                request.getPharmacyId(),
                request.getQuantity()
        );
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{pharmacyId}/{productId}")
    public ResponseEntity<Void> removeFromCart(@PathVariable String pharmacyId, @PathVariable String productId) {
        User user = getAuthenticatedUser();
        cartService.removeFromCart(user.getId(), productId, pharmacyId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping
    public ResponseEntity<Void> clearCart() {
        User user = getAuthenticatedUser();
        cartService.clearCart(user.getId());
        return ResponseEntity.ok().build();
    }
}
