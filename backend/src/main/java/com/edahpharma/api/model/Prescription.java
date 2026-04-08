package com.edahpharma.api.model;

import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Prescription {

    private Long id;
    private Long orderId;
    private String imagePath;
    private Boolean isApproved;
    private LocalDateTime createdAt;
    
}
