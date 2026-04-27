package com.edahpharma.api.service;

import com.edahpharma.api.dto.stock.StockUpdateRequest;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.exception.ResourceNotFoundException;
import com.edahpharma.api.model.Pharmacy;
import com.edahpharma.api.model.PharmacyStockPrice;
import com.edahpharma.api.repository.PharmacyRepository;
import com.edahpharma.api.repository.PharmacyStockPriceRepository;
import com.edahpharma.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
public class PharmacyStockService {

    private final PharmacyStockPriceRepository stockRepository;
    private final PharmacyRepository pharmacyRepository;
    private final UserRepository userRepository;

    @Transactional
    public void updateStock(StockUpdateRequest request) {
        String currentUserEmail = SecurityContextHolder.getContext().getAuthentication().getName();
        User user = userRepository.findByEmail(currentUserEmail)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));

        if (user.getRole() == Role.CHAIN_ADMIN) {
            // Update all branches in the chain
            updateChainStock(user.getPharmacyChainId(), request);
        } else if (user.getRole() == Role.PHARMACY_ADMIN || user.getRole() == Role.PHARMACY_STAFF) {
            // Update specific branch
            updateBranchStock(user.getPharmacyId(), request, user.getId());
        } else if (user.getRole() == Role.SUPER_ADMIN) {
            // Super admin can update any specific branch if provided in request
            if (request.getPharmacyId() != null) {
                updateBranchStock(request.getPharmacyId(), request, user.getId());
            } else {
                throw new RuntimeException("Pharmacy ID is required for Super Admin update.");
            }
        } else {
            throw new RuntimeException("Unauthorized to update stock.");
        }
    }

    private void updateChainStock(String chainId, StockUpdateRequest request) {
        if (chainId == null) throw new RuntimeException("User is not associated with a Pharmacy Chain.");
        
        List<Pharmacy> branches = pharmacyRepository.findAll().stream()
                .filter(p -> chainId.equals(p.getPharmacyChainId()))
                .toList();

        for (Pharmacy branch : branches) {
            updateBranchStock(branch.getPharmacyId(), request, "CHAIN_ADMIN_ACTION");
        }
    }

    private void updateBranchStock(String pharmacyId, StockUpdateRequest request, String updatedBy) {
        if (pharmacyId == null) throw new RuntimeException("Pharmacy ID is null.");
        
        PharmacyStockPrice stock = PharmacyStockPrice.builder()
                .pharmacyId(pharmacyId)
                .itemId(request.getItemId())
                .itemType(request.getItemType())
                .stocks(request.getStocks())
                .price(request.getPrice())
                .createdBy(updatedBy)
                .build();
        stockRepository.save(stock);
    }

    public List<PharmacyStockPrice> getPharmacyStock(String pharmacyId) {
        return stockRepository.findByPharmacyId(pharmacyId);
    }
}
