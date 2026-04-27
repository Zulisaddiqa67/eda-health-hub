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
public class Schedule {
    private String id;
    private String entityId;
    private String entityType; // PHARMACY, DOCTOR
    private String dayOfWeek; // MONDAY, TUESDAY, etc.
    private String openTime;
    private String closeTime;
    private Boolean isClosed;
    private Boolean is24Hours;
    private Boolean isOnCall;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
