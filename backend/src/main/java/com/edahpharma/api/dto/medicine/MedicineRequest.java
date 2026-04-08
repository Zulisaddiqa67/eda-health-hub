package com.edahpharma.api.dto.medicine;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.math.BigDecimal;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class MedicineRequest {
    private String name;
    private BigDecimal price;
    private Integer stockQuantity;
    private Boolean isPrescriptionRequired;
}
