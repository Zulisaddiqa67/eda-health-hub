package com.edahpharma.api.dto.medicine;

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
public class MedicineResponse {
    private String id;
    private String name;
    private String genericName;
    private String brandName;
    private String activeSalt;
    private String saltStrength;
    private String saltForm;
    private String combinationSalts;
    private String dosageForm;
    private String packSize;
    private String barcode;
    private String sku;
    private String categoryId;
    private String manufacturerId;
    private Boolean prescriptionRequired;
    private String storageCondition;
    private String sideEffects;
    private String usageInstructions;
    private String indications;
    private String contraindications;
    private String avoidDrugUsage;
    private BigDecimal price;
    private Integer stockQuantity;
    private String batchNumber;
    private java.time.LocalDate expiryDate;
    private String imageUrl;
    private String fileId;
    private Boolean status;
    private String createdBy;
    private java.time.LocalDateTime createdAt;
    private java.time.LocalDateTime updatedAt;
}
