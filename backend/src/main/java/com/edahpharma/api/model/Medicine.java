package com.edahpharma.api.model;

import lombok.*;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Medicine {

    private Long id;
    private String name;
    private BigDecimal price;
    private Integer stockQuantity;
    private Boolean isPrescriptionRequired;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

}
