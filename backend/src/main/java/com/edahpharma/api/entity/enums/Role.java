package com.edahpharma.api.entity.enums;

public enum Role {
    SUPER_ADMIN,
    CHAIN_ADMIN,
    PHARMACY_ADMIN,
    PHARMACY_STAFF,
    CLIENT,
    DRIVER;

    public static Role fromValue(String value) {
        if (value == null) return CLIENT;
        try {
            return Role.valueOf(value.toUpperCase());
        } catch (IllegalArgumentException e) {
            String sanitized = value.replace("ROLE_", "");
            try {
                return Role.valueOf(sanitized.toUpperCase());
            } catch (Exception ex) {
                return CLIENT; // Fallback
            }
        }
    }
}
