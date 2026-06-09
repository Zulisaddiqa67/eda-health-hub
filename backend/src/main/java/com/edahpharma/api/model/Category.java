package com.edahpharma.api.model;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Category {
    private String categoryId;
    private String categoryName;
    private String parentId;
    private String categoryType; // enum: PRODUCT, MEDICINE, DEVICE, SUPPLY, WELLNESS
    private String description;
    private String icon;
    private String background;
    private Boolean isActive;
    private String approvalStatus; // enum: PENDING, APPROVED, REJECTED
    private String createdByRole;
    private String createdById;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
