package com.example.Business.management.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "expense_categories")
@Getter
@Setter
public class ExpenseCategory extends BaseEntity {
    @Column(unique = true, nullable = false)
    private String name;
    
    private String description;
}

