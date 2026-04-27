package com.edahpharma.api.service;

import com.edahpharma.api.dto.medicine.MedicineRequest;
import com.edahpharma.api.dto.medicine.MedicineResponse;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.exception.ResourceNotFoundException;
import com.edahpharma.api.model.Medicine;
import com.edahpharma.api.repository.MedicineRepository;
import com.edahpharma.api.repository.PharmacyStockPriceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MedicineService {

    private final MedicineRepository medicineRepository;
    private final PharmacyStockPriceRepository stockRepository;

    public List<MedicineResponse> getAllMedicines() {
        return medicineRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public MedicineResponse getMedicineById(String id) {
        Medicine medicine = medicineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + id));
        return mapToResponse(medicine);
    }

    public MedicineResponse createMedicine(MedicineRequest request) {
        String createdBy = SecurityContextHolder.getContext().getAuthentication().getName();
        Medicine medicine = Medicine.builder()
                .name(request.getName())
                .genericName(request.getGenericName())
                .brandName(request.getBrandName())
                .activeSalt(request.getActiveSalt())
                .saltStrength(request.getSaltStrength())
                .saltForm(request.getSaltForm())
                .combinationSalts(request.getCombinationSalts())
                .dosageForm(request.getDosageForm())
                .packSize(request.getPackSize())
                .barcode(request.getBarcode())
                .sku(request.getSku())
                .categoryId(request.getCategoryId())
                .manufacturerId(request.getManufacturerId())
                .prescriptionRequired(request.getPrescriptionRequired())
                .storageCondition(request.getStorageCondition())
                .sideEffects(request.getSideEffects())
                .usageInstructions(request.getUsageInstructions())
                .indications(request.getIndications())
                .contraindications(request.getContraindications())
                .avoidDrugUsage(request.getAvoidDrugUsage())
                .price(request.getPrice())
                .stockQuantity(request.getStockQuantity())
                .batchNumber(request.getBatchNumber())
                .expiryDate(request.getExpiryDate())
                .imageUrl(request.getImageUrl())
                .status(request.getStatus())
                .createdBy(createdBy)
                .build();
        Medicine saved = medicineRepository.save(medicine);
        return mapToResponse(saved);
    }

    public MedicineResponse updateMedicine(String id, MedicineRequest request) {
        Medicine medicine = medicineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + id));
        
        // Check usage lock
        int usageCount = stockRepository.countUsage(id, "MEDICINE");
        String currentUser = SecurityContextHolder.getContext().getAuthentication().getName();
        boolean isSuperAdmin = SecurityContextHolder.getContext().getAuthentication().getAuthorities().stream()
                .anyMatch(a -> a.getAuthority().equals("SUPER_ADMIN") || a.getAuthority().equals("ADMIN"));

        if (usageCount > 0 && !isSuperAdmin && !currentUser.equals(medicine.getCreatedBy())) {
            throw new RuntimeException("Global medicine details are locked as it is being stocked by other pharmacies.");
        }

        // Update ALL fields
        if (request.getName() != null)               medicine.setName(request.getName());
        if (request.getGenericName() != null)        medicine.setGenericName(request.getGenericName());
        if (request.getBrandName() != null)          medicine.setBrandName(request.getBrandName());
        if (request.getActiveSalt() != null)         medicine.setActiveSalt(request.getActiveSalt());
        if (request.getSaltStrength() != null)       medicine.setSaltStrength(request.getSaltStrength());
        if (request.getSaltForm() != null)           medicine.setSaltForm(request.getSaltForm());
        if (request.getCombinationSalts() != null)   medicine.setCombinationSalts(request.getCombinationSalts());
        if (request.getDosageForm() != null)         medicine.setDosageForm(request.getDosageForm());
        if (request.getPackSize() != null)           medicine.setPackSize(request.getPackSize());
        if (request.getBarcode() != null)            medicine.setBarcode(request.getBarcode());
        if (request.getSku() != null)                medicine.setSku(request.getSku());
        if (request.getCategoryId() != null)         medicine.setCategoryId(request.getCategoryId());
        if (request.getManufacturerId() != null)     medicine.setManufacturerId(request.getManufacturerId());
        if (request.getPrescriptionRequired() != null) medicine.setPrescriptionRequired(request.getPrescriptionRequired());
        if (request.getStorageCondition() != null)   medicine.setStorageCondition(request.getStorageCondition());
        if (request.getSideEffects() != null)        medicine.setSideEffects(request.getSideEffects());
        if (request.getUsageInstructions() != null)  medicine.setUsageInstructions(request.getUsageInstructions());
        if (request.getIndications() != null)        medicine.setIndications(request.getIndications());
        if (request.getContraindications() != null)  medicine.setContraindications(request.getContraindications());
        if (request.getAvoidDrugUsage() != null)     medicine.setAvoidDrugUsage(request.getAvoidDrugUsage());
        if (request.getPrice() != null)              medicine.setPrice(request.getPrice());
        if (request.getStockQuantity() != null)      medicine.setStockQuantity(request.getStockQuantity());
        if (request.getBatchNumber() != null)        medicine.setBatchNumber(request.getBatchNumber());
        if (request.getExpiryDate() != null)         medicine.setExpiryDate(request.getExpiryDate());
        if (request.getImageUrl() != null)           medicine.setImageUrl(request.getImageUrl());
        if (request.getStatus() != null)             medicine.setStatus(request.getStatus());
        
        Medicine saved = medicineRepository.save(medicine);
        return mapToResponse(saved);
    }

    public void deleteMedicine(String id) {
        if (stockRepository.countUsage(id, "MEDICINE") > 0) {
            throw new RuntimeException("Cannot delete medicine as it is being stocked by pharmacies.");
        }
        if (medicineRepository.findById(id).isEmpty()) {
            throw new ResourceNotFoundException("Medicine not found with id: " + id);
        }
        medicineRepository.deleteById(id);
    }

    private MedicineResponse mapToResponse(Medicine medicine) {
        return MedicineResponse.builder()
                .id(medicine.getId())
                .name(medicine.getName())
                .genericName(medicine.getGenericName())
                .brandName(medicine.getBrandName())
                .activeSalt(medicine.getActiveSalt())
                .saltStrength(medicine.getSaltStrength())
                .saltForm(medicine.getSaltForm())
                .combinationSalts(medicine.getCombinationSalts())
                .dosageForm(medicine.getDosageForm())
                .packSize(medicine.getPackSize())
                .barcode(medicine.getBarcode())
                .sku(medicine.getSku())
                .categoryId(medicine.getCategoryId())
                .manufacturerId(medicine.getManufacturerId())
                .prescriptionRequired(medicine.getPrescriptionRequired())
                .storageCondition(medicine.getStorageCondition())
                .sideEffects(medicine.getSideEffects())
                .usageInstructions(medicine.getUsageInstructions())
                .indications(medicine.getIndications())
                .contraindications(medicine.getContraindications())
                .avoidDrugUsage(medicine.getAvoidDrugUsage())
                .price(medicine.getPrice())
                .stockQuantity(medicine.getStockQuantity())
                .batchNumber(medicine.getBatchNumber())
                .expiryDate(medicine.getExpiryDate())
                .imageUrl(medicine.getImageUrl())
                .status(medicine.getStatus())
                .createdBy(medicine.getCreatedBy())
                .createdAt(medicine.getCreatedAt())
                .updatedAt(medicine.getUpdatedAt())
                .build();
    }
}
