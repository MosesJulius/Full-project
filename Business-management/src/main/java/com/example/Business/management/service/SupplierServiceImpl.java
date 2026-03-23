package com.example.Business.management.service;

import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Supplier;
import com.example.Business.management.repository.SupplierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class SupplierServiceImpl implements SupplierService {
    private final SupplierRepository supplierRepository;

    @Override
    public Supplier getSupplierEntityById(@NonNull UUID supplierId) {
        return supplierRepository.findById(supplierId)
                .orElseThrow(() -> new ResourceNotFoundException("Supplier not found"));
    }
}

