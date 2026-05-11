package com.edahpharma.api.repository;

import com.edahpharma.api.entity.UserOtp;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class UserOtpRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<UserOtp> rowMapper = (rs, rowNum) -> UserOtp.builder()
            .phone(rs.getString("phone"))
            .otp(rs.getString("otp"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .expiryAt(rs.getTimestamp("expiry_at").toLocalDateTime())
            .isUsed(rs.getBoolean("is_used"))
            .build();

    /**
     * Upserts an OTP for a phone number. Deletes any existing row then inserts fresh.
     */
    public void upsert(UserOtp otp) {
        jdbcTemplate.update("DELETE FROM user_otp WHERE phone = ?", otp.getPhone());
        jdbcTemplate.update(
                "INSERT INTO user_otp (phone, otp, expiry_at, is_used) VALUES (?, ?, ?, ?)",
                otp.getPhone(),
                otp.getOtp(),
                otp.getExpiryAt(),
                false
        );
    }

    public Optional<UserOtp> findLatestByPhone(String phone) {
        String sql = "SELECT * FROM user_otp WHERE phone = ? ORDER BY created_at DESC LIMIT 1";
        return jdbcTemplate.query(sql, rowMapper, phone).stream().findFirst();
    }

    public void markUsed(String phone) {
        jdbcTemplate.update("UPDATE user_otp SET is_used = 1 WHERE phone = ?", phone);
    }
}
