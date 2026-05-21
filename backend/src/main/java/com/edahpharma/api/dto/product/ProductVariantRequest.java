package com.edahpharma.api.dto.product;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.util.List;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductVariantRequest {
    private String productId;
    private String productName;
    private String productSku;
    private String productType;
    private String categoryId;
    private String brandName;
    private String manufacturer;
    private String activeSalt;
    private String saltStrength;
    private String dosageForm;
    private String packSize;
    private String description;
    private Integer minStockLevel;
    private BigDecimal price;
    private Integer stockQuantity;
    private String imageUrl;
    private String fileId;
    private Boolean isPrescriptionRequired;
    private String status;
    private List<ProductBranchStockRequest> branchPricing;
}
