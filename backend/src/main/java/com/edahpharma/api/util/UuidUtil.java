package com.edahpharma.api.util;

import java.util.UUID;

public final class UuidUtil {

    private UuidUtil() {
    }

    public static String generateUuid36() {
        return UUID.randomUUID().toString();
    }
}
