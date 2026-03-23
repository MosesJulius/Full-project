package com.example.Business.management.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "suppliers")
@Getter
@Setter
public class Supplier extends BaseEntity {
    @Column(nullable = false)
    private String name;
    
    private String email;
    private String phone;
    private String address;
    private String city;
    private String state;
    private String zipCode;
    private String country;
    
    @Column(name = "tax_id")
    private String taxId;
    
    @Column(name = "is_active")
    private Boolean isActive = true;
}

