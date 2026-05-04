package com.edahpharma.api.repository;

import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class UserRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<User> userRowMapper = (rs, rowNum) -> User.builder()
            .id(rs.getString("id"))
            .email(rs.getString("email"))
            .passwordHash(rs.getString("password_hash"))
            .fullName(rs.getString("full_name"))
            .phone(rs.getString("phone"))
            .role(Role.fromValue(rs.getString("role")))
            .pharmacyId(rs.getString("pharmacy_id"))
            .pharmacyChainId(rs.getString("pharmacy_chain_id"))
            .status(rs.getString("status"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public Optional<User> findByEmail(String email) {
        String sql = "SELECT * FROM users WHERE email = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, email);
        return users.stream().findFirst();
    }

    public Optional<User> findByPhone(String phone) {
        String sql = "SELECT * FROM users WHERE phone = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, phone);
        return users.stream().findFirst();
    }

    public User save(User user) {
        if (user.getId() == null) {
            String uuid = java.util.UUID.randomUUID().toString();
            user.setId(uuid);
            String sql = "INSERT INTO users (id, email, password_hash, full_name, phone, role, pharmacy_id, pharmacy_chain_id, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
            
            jdbcTemplate.update(sql, 
                user.getId(),
                user.getEmail(),
                user.getPasswordHash(),
                user.getFullName(),
                user.getPhone(),
                user.getRole().name(),
                user.getPharmacyId(),
                user.getPharmacyChainId(),
                user.getStatus() != null ? user.getStatus() : "ACTIVE"
            );
        } else {
            String sql = "UPDATE users SET email = ?, password_hash = ?, full_name = ?, phone = ?, role = ?, pharmacy_id = ?, pharmacy_chain_id = ?, status = ? WHERE id = ?";
            jdbcTemplate.update(sql, 
                user.getEmail(), 
                user.getPasswordHash(), 
                user.getFullName(),
                user.getPhone(), 
                user.getRole().name(), 
                user.getPharmacyId(),
                user.getPharmacyChainId(),
                user.getStatus(), 
                user.getId());
        }
        return user;
    }

    public List<User> findAllByRole(Role role) {
        String sql = "SELECT * FROM users WHERE role = ?";
        return jdbcTemplate.query(sql, userRowMapper, role.name());
    }

    public List<User> findByPharmacyId(String pharmacyId) {
        String sql = "SELECT * FROM users WHERE pharmacy_id = ?";
        return jdbcTemplate.query(sql, userRowMapper, pharmacyId);
    }

    public List<User> findByPharmacyChainId(String chainId) {
        String sql = "SELECT * FROM users WHERE pharmacy_chain_id = ?";
        return jdbcTemplate.query(sql, userRowMapper, chainId);
    }
}
