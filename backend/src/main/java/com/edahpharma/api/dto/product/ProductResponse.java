package com.edahpharma.api.dto.product;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class ProductResponse {
    private String productId;
    private String productName;
    private String productSku;
    private String productType;
    private String categoryId;
    private String categoryName;
    private String brandName;
    private String branchId;
    private String branchName;
    private String manufacturer;
    private String activeSalt;
    private String saltStrength;
    private String dosageForm;
    private String packSize;
    private String description;
    private String fileId;
    private BigDecimal price;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private BigDecimal discountPrice;
    private Integer stockQuantity;
    private Integer minStockLevel;
    private String imageUrl;
    private java.util.List<String> imageUrls;
    private String barcode;
    private Boolean isPrescriptionRequired;
    private String status;
    private Boolean isVariant;
    private String parentProductId;
    private String parentProductName;
    private java.util.List<VariantSummary> variants;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    @Data
    @Builder
    @AllArgsConstructor
    @NoArgsConstructor
    public static class VariantSummary {
        private String productVariantId;
        private String productName;
        private String productSku;
        private String saltStrength;
        private Integer stockQuantity;
        private BigDecimal minPrice;
        private BigDecimal maxPrice;
        private String imageUrl;
        private String status;
        private java.util.List<ProductBranchStockRequest> branchPricing;
    }
}
