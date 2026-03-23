package com.example.Business.management.repository;

import com.example.Business.management.model.GeneralLedger;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.UUID;

@Repository
public interface GeneralLedgerRepository extends JpaRepository<GeneralLedger, UUID> {
    // Placeholder - implement GeneralLedger entity if needed
}

