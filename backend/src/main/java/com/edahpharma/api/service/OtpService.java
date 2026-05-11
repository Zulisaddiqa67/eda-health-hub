package com.edahpharma.api.service;

import com.edahpharma.api.entity.UserOtp;
import com.edahpharma.api.repository.UserOtpRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class OtpService {

    // Hardcoded OTP prefix (3 letters) — will be replaced by Twilio-generated OTP later
    private static final String OTP_LETTER_PREFIX = "GTK";
    // Hardcoded 4-digit suffix — will be randomised or Twilio-sent later
    private static final String OTP_DIGIT_SUFFIX  = "6901";
    private static final String FULL_OTP          = OTP_LETTER_PREFIX + OTP_DIGIT_SUFFIX;

    // OTP valid for 4 minutes
    private static final int OTP_EXPIRY_MINUTES = 4;

    private final UserOtpRepository userOtpRepository;

    /**
     * Stores (or refreshes) an OTP keyed by phone number.
     * Returns the letter prefix so the frontend can pre-fill those boxes.
     */
    public String sendOtp(String phone) {
        String normalizedPhone = normalizePhone(phone);

        UserOtp otp = UserOtp.builder()
            .phone(normalizedPhone)
                .otp(FULL_OTP)
                .expiryAt(LocalDateTime.now().plusMinutes(OTP_EXPIRY_MINUTES))
                .isUsed(false)
                .build();

        userOtpRepository.upsert(otp);
        return OTP_LETTER_PREFIX;
    }

    /**
     * Verifies the 4-digit portion entered by the user.
     * Throws if not found, expired, already used, or wrong code.
     */
    public void verifyOtp(String phone, String enteredDigits) {
        String normalizedPhone = normalizePhone(phone);
        String normalizedInput = normalizeInput(enteredDigits);

        UserOtp record = userOtpRepository.findLatestByPhone(normalizedPhone)
                .orElseThrow(() -> new IllegalStateException("No OTP found. Please request a new one."));

        if (record.isUsed()) {
            throw new IllegalStateException("This OTP has already been used.");
        }

        if (LocalDateTime.now().isAfter(record.getExpiryAt())) {
            throw new IllegalStateException("OTP has expired. Please resend.");
        }

        String storedOtp = normalizeInput(record.getOtp());
        boolean matches = false;

        // Primary path: frontend sends the 4-digit suffix only.
        if (normalizedInput.length() == 4) {
            matches = storedOtp.endsWith(normalizedInput);
        }

        // Fallback path: accept full OTP input if ever sent by a client.
        if (!matches && normalizedInput.length() == storedOtp.length()) {
            matches = storedOtp.equalsIgnoreCase(normalizedInput);
        }

        if (!matches) {
            throw new IllegalStateException("Invalid OTP.");
        }

        userOtpRepository.markUsed(normalizedPhone);
    }

    public boolean isOtpVerified(String phone) {
        return userOtpRepository.findLatestByPhone(normalizePhone(phone))
                .map(UserOtp::isUsed)
                .orElse(false);
    }

    private String normalizePhone(String phone) {
        return phone == null ? "" : phone.trim();
    }

    private String normalizeInput(String value) {
        return value == null ? "" : value.trim();
    }
}
