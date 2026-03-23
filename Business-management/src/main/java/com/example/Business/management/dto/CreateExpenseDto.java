package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class CreateExpenseDto {
    private LocalDate expenseDate;
    private UUID categoryId;
    private BigDecimal amount;
    private BigDecimal taxAmount;
    private String description;
    private String paymentMethod;
    private String referenceNumber;
}

