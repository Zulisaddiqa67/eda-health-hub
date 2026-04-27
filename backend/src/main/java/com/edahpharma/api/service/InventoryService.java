package com.edahpharma.api.service;

import com.edahpharma.api.dto.inventory.UnifiedInventoryResponse;
import com.edahpharma.api.model.Medicine;
import com.edahpharma.api.model.PharmacyStockPrice;
import com.edahpharma.api.model.Product;
import com.edahpharma.api.repository.MedicineRepository;
import com.edahpharma.api.repository.PharmacyStockPriceRepository;
import com.edahpharma.api.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class InventoryService {

    private final PharmacyStockPriceRepository stockRepository;
    private final MedicineRepository medicineRepository;
    private final ProductRepository productRepository;

    public List<UnifiedInventoryResponse> getPharmacyInventory(String pharmacyId) {
        List<PharmacyStockPrice> stocks = stockRepository.findByPharmacyId(pharmacyId);
        List<UnifiedInventoryResponse> responseList = new ArrayList<>();

        for (PharmacyStockPrice stock : stocks) {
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

    private UnifiedInventoryResponse mapToUnifiedResponse(PharmacyStockPrice stock, Medicine med) {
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

    private UnifiedInventoryResponse mapToUnifiedResponse(PharmacyStockPrice stock, Product prod) {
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
