package com.edahpharma.api.repository;

import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import java.util.Optional;

@Repository
public class UserRepository {

    private final JdbcTemplate jdbcTemplate;

    public UserRepository(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    private final RowMapper<User> userRowMapper = (rs, rowNum) -> User.builder()
            .id(rs.getLong("id"))
            .email(rs.getString("email"))
            .password(rs.getString("password_hash"))
            .phone(rs.getString("phone"))
            .role(Role.fromValue(rs.getString("role")))
            .status(rs.getString("status"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public Optional<User> findByEmail(String email) {
        String sql = "SELECT * FROM users WHERE email = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, email);
        return users.stream().findFirst();
    }

    public User save(User user) {
        if (user.getId() == null) {
            String sql = "INSERT INTO users (email, password_hash, phone, role, status) VALUES (?, ?, ?, ?, ?)";
            
            KeyHolder keyHolder = new GeneratedKeyHolder();
            jdbcTemplate.update(connection -> {
                PreparedStatement ps = connection.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
                int ind = 1;
                ps.setString(ind++, user.getEmail());
                ps.setString(ind++, user.getPassword());
                ps.setString(ind++, user.getPhone());
                ps.setString(ind++, user.getRole().name());
                ps.setString(ind++, user.getStatus() != null ? user.getStatus() : "ACTIVE");
                return ps;
            }, keyHolder);

            Number key = keyHolder.getKey();
            if (key != null) {
                user.setId(key.longValue());
            }
        } else {
            String sql = "UPDATE users SET email = ?, password_hash = ?, phone = ?, role = ?, status = ? WHERE id = ?";
            jdbcTemplate.update(sql, 
                user.getEmail(), 
                user.getPassword(), 
                user.getPhone(), 
                user.getRole().name(), 
                user.getStatus(), 
                user.getId());
        }
        return user;
    }

    public List<User> findAllByRole(Role role) {
        String sql = "SELECT * FROM users WHERE role = ?";
        return jdbcTemplate.query(sql, userRowMapper, role.name());
    }
}
