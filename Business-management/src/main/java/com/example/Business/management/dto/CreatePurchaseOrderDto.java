package com.example.Business.management.dto;

import lombok.Data;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;

@Data
public class CreatePurchaseOrderDto {
    private UUID supplierId;
    private LocalDate expectedDeliveryDate;
    private String notes;
    private List<PurchaseItemDto> items;
}

