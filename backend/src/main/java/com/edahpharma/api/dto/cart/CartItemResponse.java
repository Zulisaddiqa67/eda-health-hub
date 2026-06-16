package com.edahpharma.api.dto.cart;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.math.BigDecimal;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CartItemResponse {
    private String productId;
    private String pharmacyId;
    private BigDecimal price;
    private int quantity;
    private String productName;
    private String packSize;
    private boolean rxRequired;
    private String imageUrl;
    private String brandName;
    private String branchName;
}
