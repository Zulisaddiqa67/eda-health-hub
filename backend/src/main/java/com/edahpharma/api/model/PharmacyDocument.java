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
public class PharmacyDocument {
    private String pharmacyId;
    private String documentId;
    private String fileId; // Link to central files table
    private String documentType; // LICENSE, TAX_CERT, OWNER_ID, STORE_PHOTO
    private String status; // pending, approved, rejected
    private String reason;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime uploadedAt;
}
