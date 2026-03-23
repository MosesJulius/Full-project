package com.example.Business.management.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "payroll_records")
@Getter
@Setter
public class PayrollRecord extends BaseEntity {
    @ManyToOne
    @JoinColumn(name = "payroll_period_id")
    private PayrollPeriod payrollPeriod;

    @ManyToOne
    @JoinColumn(name = "employee_id")
    private Employee employee;

    @Column(precision = 15, scale = 2)
    private BigDecimal basicSalary;

    @Column(precision = 15, scale = 2)
    private BigDecimal overtimeAmount = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal bonusAmount = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal allowanceAmount = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal grossSalary;

    @Column(precision = 15, scale = 2)
    private BigDecimal taxDeduction = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal otherDeductions = BigDecimal.ZERO;

    @Column(precision = 15, scale = 2)
    private BigDecimal netSalary;

    private String status = "draft";
    private LocalDate paymentDate;
    private String notes;

    @OneToMany(mappedBy = "payrollRecord", cascade = CascadeType.ALL)
    private List<PayrollItem> items = new ArrayList<>();
}