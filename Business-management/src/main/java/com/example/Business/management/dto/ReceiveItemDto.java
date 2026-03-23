package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.util.UUID;

@Data
public class ReceiveItemDto {
    private UUID itemId;
    private BigDecimal receivedQuantity;
}

