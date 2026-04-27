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
public class Pharmacy {
    private String pharmacyId;
    private String pharmacyName;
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
    private String pharmacyChainId;
    private String createdBy;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
    private String pharmaciescol;
    private String documentApproval; // pending, verified, suspended
    private String tags;
    private String taxId;
    private java.time.LocalDate licenseExpiryDate;
    private String pharmacistName;
    private String pharmacistLicenseNumber;
    private Integer establishedYear;
    private String verificationNotes;
}
