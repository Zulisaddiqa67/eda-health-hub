package com.edahpharma.api.repository;

import lombok.RequiredArgsConstructor;
import org.springframework.jdbc.BadSqlGrammarException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

@Repository
@RequiredArgsConstructor
public class ChainRepository {

    private final JdbcTemplate jdbcTemplate;

    public void createChain(String chainId, String chainName, String createdBy) {
        try {
            String sql = "INSERT INTO chain (chain_id, chain_name, created_by) VALUES (?, ?, ?)";
            jdbcTemplate.update(sql, chainId, chainName, createdBy);
        } catch (BadSqlGrammarException ex) {
            // Backward compatibility for environments still using branch_chain.
            String fallbackSql = "INSERT INTO branch_chain (branch_chain_id, branch_brand_name, created_by) VALUES (?, ?, ?)";
            jdbcTemplate.update(fallbackSql, chainId, chainName, createdBy);
        }
    }
}
