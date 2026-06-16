package com.edahpharma.api.util;

import com.fasterxml.jackson.core.JsonProcessingException;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import lombok.RequiredArgsConstructor;
import org.springframework.dao.DataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.Map;

@Component
@RequiredArgsConstructor
public class ConfigUtil {

    private final JdbcTemplate jdbcTemplate;
    private final ObjectMapper objectMapper;

    public String getConfig(String code) {
        try {
            boolean hasCode = code != null && !code.isBlank();
            String sql = hasCode
                ? "SELECT code, `value` FROM config WHERE code LIKE CONCAT(?, '%') ORDER BY code"
                : "SELECT code, `value` FROM config ORDER BY code";

            List<Map<String, Object>> rows = hasCode
                ? jdbcTemplate.queryForList(sql, code.trim())
                : jdbcTemplate.queryForList(sql);

            return objectMapper.writeValueAsString(rows);
        } catch (DataAccessException exception) {
            return "[]";
        } catch (JsonProcessingException exception) {
            throw new IllegalStateException("Unable to serialize config rows", exception);
        }
    }

    public String getSpecificConfig(String code, String fieldName) {
        if (fieldName == null || fieldName.isBlank()) {
            throw new IllegalArgumentException("fieldName is required");
        }

        String json = getConfig(code);
        try {
            JsonNode rows = objectMapper.readTree(json);
            if (!rows.isArray() || rows.isEmpty()) {
                return null;
            }

            JsonNode valueNode = rows.get(0).get(fieldName);
            if (valueNode == null || valueNode.isNull()) {
                return null;
            }
            return valueNode.asText();
        } catch (JsonProcessingException exception) {
            throw new IllegalStateException("Unable to parse config JSON", exception);
        }
    }
}