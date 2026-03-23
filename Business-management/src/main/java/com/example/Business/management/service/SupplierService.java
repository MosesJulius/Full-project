package com.example.Business.management.service;

import org.springframework.lang.NonNull;
import java.util.UUID;

public interface SupplierService {
    com.example.Business.management.model.Supplier getSupplierEntityById(@NonNull UUID supplierId);
}

