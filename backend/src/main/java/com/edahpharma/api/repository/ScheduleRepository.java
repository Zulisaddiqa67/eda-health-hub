package com.edahpharma.api.repository;

import com.edahpharma.api.model.Schedule;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
@RequiredArgsConstructor
public class ScheduleRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<Schedule> rowMapper = (rs, rowNum) -> Schedule.builder()
            .id(rs.getString("id"))
            .entityId(rs.getString("entity_id"))
            .entityType(rs.getString("entity_type"))
            .dayOfWeek(rs.getString("day_of_week"))
            .openTime(rs.getString("open_time"))
            .closeTime(rs.getString("close_time"))
            .isClosed(rs.getBoolean("is_closed"))
            .is24Hours(rs.getBoolean("is_24_hours"))
            .isOnCall(rs.getBoolean("is_on_call"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public List<Schedule> findByEntity(String entityId, String entityType) {
        String sql = "SELECT * FROM schedules WHERE entity_id = ? AND entity_type = ? ORDER BY FIELD(day_of_week, 'MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY')";
        return jdbcTemplate.query(sql, rowMapper, entityId, entityType);
    }

    public void save(Schedule schedule) {
        if (schedule.getId() == null) {
            schedule.setId(java.util.UUID.randomUUID().toString());
            String sql = "INSERT INTO schedules (id, entity_id, entity_type, day_of_week, open_time, close_time, is_closed, is_24_hours, is_on_call) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql, schedule.getId(), schedule.getEntityId(), schedule.getEntityType(), schedule.getDayOfWeek(), schedule.getOpenTime(), schedule.getCloseTime(), schedule.getIsClosed(), schedule.getIs24Hours(), schedule.getIsOnCall());
        } else {
            String sql = "UPDATE schedules SET day_of_week = ?, open_time = ?, close_time = ?, is_closed = ?, is_24_hours = ?, is_on_call = ? WHERE id = ?";
            jdbcTemplate.update(sql, schedule.getDayOfWeek(), schedule.getOpenTime(), schedule.getCloseTime(), schedule.getIsClosed(), schedule.getIs24Hours(), schedule.getIsOnCall(), schedule.getId());
        }
    }

    public void deleteByEntity(String entityId, String entityType) {
        jdbcTemplate.update("DELETE FROM schedules WHERE entity_id = ? AND entity_type = ?", entityId, entityType);
    }
}
