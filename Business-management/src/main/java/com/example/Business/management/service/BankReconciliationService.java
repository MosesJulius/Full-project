package com.example.Business.management.service;

import com.example.Business.management.dto.ReconciliationDto;
import com.example.Business.management.dto.StartReconciliationDto;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
public class BankReconciliationService {
    // Placeholder implementation - requires BankAccount, BankTransaction, BankReconciliation entities
    public ReconciliationDto startReconciliation(StartReconciliationDto dto, UUID userId) {
        throw new UnsupportedOperationException("Bank reconciliation not yet fully implemented");
    }

    public ReconciliationDto reconcileTransaction(UUID reconciliationId, UUID transactionId, boolean isReconciled) {
        throw new UnsupportedOperationException("Bank reconciliation not yet fully implemented");
    }

    public ReconciliationDto completeReconciliation(UUID reconciliationId) {
        throw new UnsupportedOperationException("Bank reconciliation not yet fully implemented");
    }
}