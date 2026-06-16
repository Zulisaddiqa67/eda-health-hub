package com.edahpharma.api.repository;

import com.edahpharma.api.entity.ClientAddress;
import com.edahpharma.api.util.UuidUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import java.sql.SQLException;
import java.util.List;
import java.util.Optional;

@Repository
@RequiredArgsConstructor
public class ClientAddressRepository {

    private final JdbcTemplate jdbcTemplate;

    private final RowMapper<ClientAddress> addressRowMapper = (rs, rowNum) -> ClientAddress.builder()
            .id(rs.getString("id"))
            .clientId(rs.getString("client_id"))
            .type(rs.getString("type"))
            .label(rs.getString("label"))
            .street(rs.getString("street"))
            .building(rs.getString("building"))
            .floor(rs.getString("floor"))
            .apt(rs.getString("apt"))
            .area(rs.getString("area"))
            .city(rs.getString("city"))
            .latitude(rs.getString("latitude"))
            .longitude(rs.getString("longitude"))
            .createdAt(rs.getTimestamp("created_at") != null ? rs.getTimestamp("created_at").toLocalDateTime() : null)
            .updatedAt(rs.getTimestamp("updated_at") != null ? rs.getTimestamp("updated_at").toLocalDateTime() : null)
            .build();

    public List<ClientAddress> findAllByClientId(String clientId) {
        String sql = "SELECT * FROM client_addresses WHERE client_id = ? ORDER BY created_at DESC";
        return jdbcTemplate.query(sql, addressRowMapper, clientId);
    }

    public Optional<ClientAddress> findById(String id) {
        String sql = "SELECT * FROM client_addresses WHERE id = ?";
        List<ClientAddress> results = jdbcTemplate.query(sql, addressRowMapper, id);
        return results.stream().findFirst();
    }

    public ClientAddress save(ClientAddress address) {
        if (address.getId() == null || address.getId().isBlank()) {
            address.setId(UuidUtil.generateUuid36());
            String sql = "INSERT INTO client_addresses (id, client_id, type, label, street, building, floor, apt, area, city, latitude, longitude) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)";
            jdbcTemplate.update(sql,
                    address.getId(),
                    address.getClientId(),
                    address.getType(),
                    address.getLabel(),
                    address.getStreet(),
                    address.getBuilding(),
                    address.getFloor(),
                    address.getApt(),
                    address.getArea(),
                    address.getCity(),
                    address.getLatitude(),
                    address.getLongitude()
            );
        } else {
            String sql = "UPDATE client_addresses SET type = ?, label = ?, street = ?, building = ?, floor = ?, apt = ?, area = ?, city = ?, latitude = ?, longitude = ? WHERE id = ? AND client_id = ?";
            jdbcTemplate.update(sql,
                    address.getType(),
                    address.getLabel(),
                    address.getStreet(),
                    address.getBuilding(),
                    address.getFloor(),
                    address.getApt(),
                    address.getArea(),
                    address.getCity(),
                    address.getLatitude(),
                    address.getLongitude(),
                    address.getId(),
                    address.getClientId()
            );
        }
        return address;
    }

    public boolean deleteByIdAndClientId(String id, String clientId) {
        String sql = "DELETE FROM client_addresses WHERE id = ? AND client_id = ?";
        int rows = jdbcTemplate.update(sql, id, clientId);
        return rows > 0;
    }
}
