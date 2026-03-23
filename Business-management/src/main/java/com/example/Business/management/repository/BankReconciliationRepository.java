package com.example.Business.management.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import com.example.Business.management.model.BankReconciliation;

import java.util.UUID;

@Repository
public interface BankReconciliationRepository extends JpaRepository<BankReconciliation, UUID> {
    // Placeholder - implement BankReconciliation entity if needed
}

