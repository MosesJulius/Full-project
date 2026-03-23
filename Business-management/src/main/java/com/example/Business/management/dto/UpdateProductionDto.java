package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class UpdateProductionDto {
    private BigDecimal quantity;
    private String notes;
}

