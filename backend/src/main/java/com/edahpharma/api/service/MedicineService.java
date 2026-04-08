package com.edahpharma.api.service;

import com.edahpharma.api.dto.medicine.MedicineRequest;
import com.edahpharma.api.dto.medicine.MedicineResponse;
import com.edahpharma.api.exception.ResourceNotFoundException;
import com.edahpharma.api.model.Medicine;
import com.edahpharma.api.repository.MedicineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class MedicineService {

    private final MedicineRepository medicineRepository;

    public List<MedicineResponse> getAllMedicines() {
        return medicineRepository.findAll().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public MedicineResponse getMedicineById(Long id) {
        Medicine medicine = medicineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + id));
        return mapToResponse(medicine);
    }

    public MedicineResponse createMedicine(MedicineRequest request) {
        Medicine medicine = Medicine.builder()
                .name(request.getName())
                .price(request.getPrice())
                .stockQuantity(request.getStockQuantity())
                .isPrescriptionRequired(request.getIsPrescriptionRequired())
                .build();
        Medicine saved = medicineRepository.save(medicine);
        return mapToResponse(saved);
    }

    public MedicineResponse updateMedicine(Long id, MedicineRequest request) {
        Medicine medicine = medicineRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Medicine not found with id: " + id));
        
        medicine.setName(request.getName());
        medicine.setPrice(request.getPrice());
        medicine.setStockQuantity(request.getStockQuantity());
        medicine.setIsPrescriptionRequired(request.getIsPrescriptionRequired());
        
        Medicine saved = medicineRepository.save(medicine);
        return mapToResponse(saved);
    }

    public void deleteMedicine(Long id) {
        if (medicineRepository.findById(id).isEmpty()) {
            throw new ResourceNotFoundException("Medicine not found with id: " + id);
        }
        medicineRepository.deleteById(id);
    }

    private MedicineResponse mapToResponse(Medicine medicine) {
        return MedicineResponse.builder()
                .id(medicine.getId())
                .name(medicine.getName())
                .price(medicine.getPrice())
                .stockQuantity(medicine.getStockQuantity())
                .isPrescriptionRequired(medicine.getIsPrescriptionRequired())
                .createdAt(medicine.getCreatedAt())
                .updatedAt(medicine.getUpdatedAt())
                .build();
    }
}
