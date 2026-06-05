package com.edahpharma.api.model;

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
public class Branch {
    private String branchId;
    private String branchName;
    private String licenseNumber;
    private String ownerName;
    private String phone;
    private String email;
    private String address;
    private String city;
    private String province;
    private String country;
    private BigDecimal latitude;
    private BigDecimal longitude;
    private Boolean is24Hours;
    private String status; // active, inactive
    private String branchChainId;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String branchescol;
    private String documentApproval; // pending, verified, suspended
    private String tags;
    private String taxId;
    private java.time.LocalDate licenseExpiryDate;
    private String pharmacistName;
    private String pharmacistLicenseNumber;
    private Integer establishedYear;
    private String verificationNotes;
    private BigDecimal distanceKm;
    private Integer etaMinutes;
}
