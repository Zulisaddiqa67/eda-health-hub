package com.edahpharma.api.dto.address;

import jakarta.validation.constraints.NotBlank;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AddressRequest {
    @NotBlank(message = "Address type is required")
    private String type;

    private String label;

    @NotBlank(message = "Street address is required")
    private String street;

    private String building;
    private String floor;
    private String apt;

    @NotBlank(message = "Area/District is required")
    private String area;

    private String city;
    private String latitude;
    private String longitude;
}
