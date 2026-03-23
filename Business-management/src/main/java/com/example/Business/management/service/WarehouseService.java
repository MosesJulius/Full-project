package com.example.Business.management.service;

import org.springframework.lang.NonNull;
import java.util.UUID;

public interface WarehouseService {
    com.example.Business.management.model.Warehouse getWarehouseEntityById(@NonNull UUID warehouseId);
}

