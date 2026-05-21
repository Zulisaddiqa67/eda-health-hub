package com.edahpharma.api.dto.product;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductRequest {
    private String productId;
    private String productName;
    private String productSku;
    private String productType;   // MEDICINE | DEVICE | SUPPLY | WELLNESS
    private String categoryId;
    private String brandName;
    private String manufacturer;
    private String activeSalt;
    private String saltStrength;
    private String dosageForm;
    private String packSize;
    private String description;
    private String imageUrl;
    private String fileId;
    private BigDecimal price;
    private Integer stockQuantity;
    private Integer minStockLevel;
    private Boolean isPrescriptionRequired;
    private String status;
    private String parentProductId;

    // Backward compatibility with existing frontend payloads.
    private BigDecimal discountPrice;
    private String barcode;

    private java.util.List<ProductBranchStockRequest> branchPricing;
    private java.util.List<ProductVariantRequest> variants;
}
