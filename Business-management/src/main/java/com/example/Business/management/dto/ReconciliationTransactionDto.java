package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class ReconciliationTransactionDto {
    private UUID id;
    private LocalDate transactionDate;
    private String description;
    private BigDecimal amount;
    private String type; // debit, credit
    private Boolean isReconciled;
}

