package com.example.Business.management.service;

import java.math.BigDecimal;
import java.util.UUID;

public interface InventoryService {
    void updateStock(UUID productId, BigDecimal quantity, String movementType, UUID referenceId, UUID userId);
}

