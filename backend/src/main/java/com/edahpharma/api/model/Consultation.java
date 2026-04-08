package com.edahpharma.api.model;

import com.edahpharma.api.entity.enums.ConsultationType;
import lombok.*;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Consultation {

    private Long id;
    private Long clientId;
    private Long doctorId;
    private String triageSummary;
    private ConsultationType consultationType;
    private LocalDateTime createdAt;
    
}
