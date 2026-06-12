package com.edahpharma.api.service;

import com.edahpharma.api.dto.product.ProductResponse;
import com.edahpharma.api.repository.RecentSearchRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class RecentSearchService {

    private final RecentSearchRepository recentSearchRepository;
    private final ProductService productService;

    public void saveRecentSearch(String userId, String productId) {
        recentSearchRepository.saveRecentSearch(userId, productId);
    }

    public List<ProductResponse> getRecentSearchesForUser(String userId, int limit) {
        List<String> productIds = recentSearchRepository.findRecentProductIdsByUser(userId, limit);
        List<ProductResponse> responses = new ArrayList<>();
        for (String pid : productIds) {
            try {
                ProductResponse resp = productService.getProductById(pid);
                if (resp != null) responses.add(resp);
            } catch (Exception ignored) {
                // skip missing products
            }
        }
        return responses;
    }
}
