package com.edahpharma.api.service;

import com.edahpharma.api.entity.CartItem;
import com.edahpharma.api.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CartService {

    private final CartRepository cartRepository;

    public List<CartItem> getCart(String userId) {
        return cartRepository.findByUserId(userId);
    }

    @Transactional
    public void addToCart(String userId, String productId, String pharmacyId, BigDecimal price, int quantity) {
        CartItem cartItem = CartItem.builder()
                .userId(userId)
                .productId(productId)
                .pharmacyId(pharmacyId)
                .price(price)
                .quantity(quantity)
                .build();
        cartRepository.upsertIncrement(cartItem);
    }

    @Transactional
    public void updateQuantity(String userId, String productId, String pharmacyId, int quantity) {
        if (quantity <= 0) {
            cartRepository.deleteByKey(userId, productId, pharmacyId);
        } else {
            cartRepository.updateQuantity(userId, productId, pharmacyId, quantity);
        }
    }

    @Transactional
    public void removeFromCart(String userId, String productId, String pharmacyId) {
        cartRepository.deleteByKey(userId, productId, pharmacyId);
    }

    @Transactional
    public void clearCart(String userId) {
        cartRepository.clearCart(userId);
    }
}
