package com.edahpharma.api.dto.cart;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateCartItemQuantityRequest {
    @NotBlank(message = "Product ID is required")
    private String productId;

    @NotBlank(message = "Pharmacy/Branch ID is required")
    private String pharmacyId;

    @Min(value = 0, message = "Quantity cannot be negative")
    private int quantity;
}
