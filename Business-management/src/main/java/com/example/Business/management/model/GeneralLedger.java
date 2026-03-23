package com.example.Business.management.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Setter
@Getter
@Entity
@Table(name = "general_ledger")
public class GeneralLedger {

    @Id
    private UUID id;

    private String description;
    private Double amount;

}
