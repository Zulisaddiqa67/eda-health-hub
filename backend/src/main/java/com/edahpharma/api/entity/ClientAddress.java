package com.edahpharma.api.entity;

import lombok.*;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ClientAddress {
    private String id;
    private String clientId;
    private String type;
    private String label;
    private String street;
    private String building;
    private String floor;
    private String apt;
    private String area;
    private String city;
    private String latitude;
    private String longitude;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
