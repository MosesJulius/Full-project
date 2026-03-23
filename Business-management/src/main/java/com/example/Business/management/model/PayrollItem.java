package com.example.Business.management.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "payroll_items")
@Getter
@Setter
public class PayrollItem extends BaseEntity {
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "payroll_record_id", nullable = false)
    private PayrollRecord payrollRecord;
    
    @Column(nullable = false)
    private String type; // salary, overtime, bonus, allowance, tax, deduction
    
    @Column(nullable = false)
    private String description;
    
    @Column(precision = 15, scale = 2, nullable = false)
    private BigDecimal amount;
}

