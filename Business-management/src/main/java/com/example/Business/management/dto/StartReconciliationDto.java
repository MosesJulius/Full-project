package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class StartReconciliationDto {
    private UUID bankAccountId;
    private LocalDate startDate;
    private LocalDate endDate;
    private BigDecimal openingBalance;
}

