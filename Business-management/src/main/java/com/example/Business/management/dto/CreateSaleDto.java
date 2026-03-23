package com.example.Business.management.dto;

import lombok.Data;

import java.util.List;
import java.util.UUID;

@Data
public class CreateSaleDto {
    private UUID customerId;
    private UUID branchId;
    private String notes;
    private List<SaleItemDto> items;
}

