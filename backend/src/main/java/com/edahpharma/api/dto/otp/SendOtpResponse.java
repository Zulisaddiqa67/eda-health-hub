package com.edahpharma.api.dto.otp;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class SendOtpResponse {
    private String letterPrefix; // The 3 pre-filled letters returned to the frontend
    private String message;
}
