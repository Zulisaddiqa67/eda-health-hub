package com.edahpharma.api.entity;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItem {
    private String userId;
    private String productId;
    private String pharmacyId;
    private BigDecimal price;
    private int quantity;

    // Joined fields for ease of presentation
    private String productName;
    private String packSize;
    private boolean isPrescriptionRequired;
    private String imageUrl;
    private String brandName;
    private String branchName;

    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
