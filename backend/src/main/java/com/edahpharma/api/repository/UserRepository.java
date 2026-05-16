package com.edahpharma.api.repository;

import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.util.UuidUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.SQLException;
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
            .branchId(getStringOrNull(rs, "branch_id"))
            .branchChainId(rs.getString("branch_chain_id"))
            .createdBy(getStringOrNull(rs, "created_by"))
            .status(rs.getString("status"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    private String getStringOrNull(java.sql.ResultSet rs, String columnName) {
        try {
            return rs.getString(columnName);
        } catch (SQLException ex) {
            return null;
        }
    }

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

    public Optional<User> findById(String id) {
        String sql = "SELECT * FROM users WHERE id = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, id);
        return users.stream().findFirst();
    }

    public Optional<User> findByIdAndRoleAndCreatedBy(String id, Role role, String createdBy) {
        String sql = "SELECT * FROM users WHERE id = ? AND role = ? AND created_by = ?";
        List<User> users = jdbcTemplate.query(sql, userRowMapper, id, role.name(), createdBy);
        return users.stream().findFirst();
    }

    public User save(User user) {
        if (user.getId() == null) {
            user.setId(UuidUtil.generateUuid36());
            try {
            String sql = "INSERT INTO users (id, email, password_hash, full_name, phone, role, branch_id, branch_chain_id, created_by, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
                jdbcTemplate.update(sql,
                        user.getId(),
                        user.getEmail(),
                        user.getPasswordHash(),
                        user.getFullName(),
                        user.getPhone(),
                        user.getRole().name(),
                        user.getBranchId(),
                        user.getBranchChainId(),
                user.getCreatedBy(),
                        user.getStatus() != null ? user.getStatus() : "ACTIVE"
                );
            } catch (BadSqlGrammarException ex) {
            String fallbackSql = "INSERT INTO users (id, email, password_hash, full_name, phone, role, branch_chain_id, created_by, status) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
                jdbcTemplate.update(fallbackSql,
                        user.getId(),
                        user.getEmail(),
                        user.getPasswordHash(),
                        user.getFullName(),
                        user.getPhone(),
                        user.getRole().name(),
                        user.getBranchChainId(),
                user.getCreatedBy(),
                        user.getStatus() != null ? user.getStatus() : "ACTIVE"
                );
            }
        } else {
            try {
            String sql = "UPDATE users SET email = ?, password_hash = ?, full_name = ?, phone = ?, role = ?, branch_id = ?, branch_chain_id = ?, created_by = ?, status = ? WHERE id = ?";
                jdbcTemplate.update(sql,
                        user.getEmail(),
                        user.getPasswordHash(),
                        user.getFullName(),
                        user.getPhone(),
                        user.getRole().name(),
                        user.getBranchId(),
                        user.getBranchChainId(),
                user.getCreatedBy(),
                        user.getStatus(),
                        user.getId());
            } catch (BadSqlGrammarException ex) {
            String fallbackSql = "UPDATE users SET email = ?, password_hash = ?, full_name = ?, phone = ?, role = ?, branch_chain_id = ?, created_by = ?, status = ? WHERE id = ?";
                jdbcTemplate.update(fallbackSql,
                        user.getEmail(),
                        user.getPasswordHash(),
                        user.getFullName(),
                        user.getPhone(),
                        user.getRole().name(),
                        user.getBranchChainId(),
                user.getCreatedBy(),
                        user.getStatus(),
                        user.getId());
            }
        }
        return user;
    }

    public List<User> findAllByRole(Role role) {
        String sql = "SELECT * FROM users WHERE role = ?";
        return jdbcTemplate.query(sql, userRowMapper, role.name());
    }

    public List<User> findAllByRoleAndCreatedBy(Role role, String createdBy) {
        String sql = "SELECT * FROM users WHERE role = ? AND created_by = ?";
        return jdbcTemplate.query(sql, userRowMapper, role.name(), createdBy);
    }

    public List<User> findAllByRoleAndBranchChainId(Role role, String branchChainId) {
        String sql = "SELECT * FROM users WHERE role = ? AND branch_chain_id = ?";
        return jdbcTemplate.query(sql, userRowMapper, role.name(), branchChainId);
    }

    public List<User> findByBranchId(String branchId) {
        String sql = "SELECT * FROM users WHERE branch_id = ?";
        return jdbcTemplate.query(sql, userRowMapper, branchId);
    }

    public List<User> findByBranchChainId(String chainId) {
        String sql = "SELECT * FROM users WHERE branch_chain_id = ?";
        return jdbcTemplate.query(sql, userRowMapper, chainId);
    }

    public void updatePasswordByPhone(String phone, String newPasswordHash) {
        String sql = "UPDATE users SET password_hash = ? WHERE phone = ?";
        jdbcTemplate.update(sql, newPasswordHash, phone);
    }

    public Optional<String> findAssignedBranchNameByUserId(String userId) {
        String sql = "SELECT b.branch_name " +
                "FROM user_branches ub " +
                "JOIN branches b ON b.branch_id = ub.branch_id " +
                "WHERE ub.user_id = ? " +
                "ORDER BY ub.updated_at DESC LIMIT 1";
        List<String> names = jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("branch_name"), userId);
        return names.stream().findFirst();
    }

    public Optional<String> findPrimaryBranchIdByUserId(String userId) {
        String sql = "SELECT ub.branch_id FROM user_branches ub WHERE ub.user_id = ? ORDER BY ub.updated_at DESC LIMIT 1";
        List<String> ids = jdbcTemplate.query(sql, (rs, rowNum) -> rs.getString("branch_id"), userId);
        return ids.stream().findFirst();
    }
}
