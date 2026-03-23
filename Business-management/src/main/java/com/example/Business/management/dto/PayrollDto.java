package com.example.Business.management.dto;

import lombok.Data;
import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.UUID;

@Data
public class PayrollDto {
    private UUID id;
    private UUID payrollPeriodId;
    private String periodName;
    private UUID employeeId;
    private String employeeName;
    private BigDecimal basicSalary;
    private BigDecimal overtimeAmount;
    private BigDecimal bonusAmount;
    private BigDecimal allowanceAmount;
    private BigDecimal grossSalary;
    private BigDecimal taxDeduction;
    private BigDecimal otherDeductions;
    private BigDecimal netSalary;
    private String status;
    private LocalDate paymentDate;
}

