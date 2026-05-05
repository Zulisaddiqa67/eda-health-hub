package com.edahpharma.api.service;

import com.edahpharma.api.dto.inventory.UnifiedInventoryResponse;
import com.edahpharma.api.model.Medicine;
import com.edahpharma.api.model.BranchStockPrice;
import com.edahpharma.api.model.Product;
import com.edahpharma.api.repository.MedicineRepository;
import com.edahpharma.api.repository.BranchStockPriceRepository;
import com.edahpharma.api.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final BranchStockPriceRepository stockRepository;
    private final MedicineRepository medicineRepository;
    private final ProductRepository productRepository;

    public List<UnifiedInventoryResponse> getBranchInventory(String branchId) {
        List<BranchStockPrice> stocks = stockRepository.findByBranchId(branchId);
        List<UnifiedInventoryResponse> responseList = new ArrayList<>();

        for (BranchStockPrice stock : stocks) {
            if ("MEDICINE".equals(stock.getItemType())) {
                Optional<Medicine> med = medicineRepository.findById(stock.getItemId());
                med.ifPresent(m -> responseList.add(mapToUnifiedResponse(stock, m)));
            } else if ("PRODUCT".equals(stock.getItemType())) {
                Optional<Product> prod = productRepository.findById(stock.getItemId());
                prod.ifPresent(p -> responseList.add(mapToUnifiedResponse(stock, p)));
            }
        }
        return responseList;
    }

    private UnifiedInventoryResponse mapToUnifiedResponse(BranchStockPrice stock, Medicine med) {
        return UnifiedInventoryResponse.builder()
                .itemId(stock.getItemId())
                .itemType("MEDICINE")
                .name(med.getName())
                .category("Medicine")
                .price(stock.getPrice())
                .stocks(stock.getStocks())
                .imageUrl(med.getImageUrl())
                .barcode(med.getBarcode())
                .isPrescriptionRequired(med.getPrescriptionRequired())
                .status(stock.getStocks() > 0 ? "Available" : "Out of Stock")
                .brandName(med.getBrandName())
                .dosageForm(med.getDosageForm())
                .activeSalt(med.getActiveSalt())
                .build();
    }

    private UnifiedInventoryResponse mapToUnifiedResponse(BranchStockPrice stock, Product prod) {
        return UnifiedInventoryResponse.builder()
                .itemId(stock.getItemId())
                .itemType("PRODUCT")
                .name(prod.getProductName())
                .category("General Product")
                .price(stock.getPrice())
                .stocks(stock.getStocks())
                .imageUrl(prod.getImageUrl())
                .barcode(prod.getBarcode())
                .isPrescriptionRequired(prod.getIsPrescriptionRequired())
                .status(stock.getStocks() > 0 ? "Available" : "Out of Stock")
                .brandName(prod.getBrandName())
                .build();
    }
}
