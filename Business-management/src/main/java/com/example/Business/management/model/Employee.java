package com.example.Business.management.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "employees")
@Getter
@Setter
public class Employee extends BaseEntity {
    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id")
    private User user;
    
    @Column(name = "employee_number", unique = true)
    private String employeeNumber;
    
    @Column(name = "hire_date")
    private LocalDate hireDate;
    
    @Column(name = "basic_salary", precision = 15, scale = 2)
    private BigDecimal basicSalary;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "branch_id")
    private Branch branch;
    
    @Column(name = "is_active")
    private Boolean isActive = true;
}

