package com.example.Business.management.controller;

import com.example.Business.management.dto.ReconciliationDto;
import com.example.Business.management.dto.StartReconciliationDto;
import com.example.Business.management.service.BankReconciliationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequestMapping("/api/bank-reconciliation")
@RequiredArgsConstructor
public class BankReconciliationController {

    private final BankReconciliationService reconciliationService;

    @PostMapping("/start")
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT', 'MANAGER')")
    public ReconciliationDto startReconciliation(@RequestBody StartReconciliationDto dto,
                                                 @AuthenticationPrincipal UUID userId) {
        return reconciliationService.startReconciliation(dto, userId);
    }

    @PostMapping("/{reconciliationId}/reconcile")
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT', 'MANAGER')")
    public ReconciliationDto reconcileTransaction(@PathVariable UUID reconciliationId,
                                                  @RequestParam UUID transactionId,
                                                  @RequestParam boolean isReconciled) {
        return reconciliationService.reconcileTransaction(reconciliationId, transactionId, isReconciled);
    }

    @PostMapping("/{reconciliationId}/complete")
    @PreAuthorize("hasAnyRole('ADMIN', 'ACCOUNTANT', 'MANAGER')")
    public ReconciliationDto completeReconciliation(@PathVariable UUID reconciliationId) {
        return reconciliationService.completeReconciliation(reconciliationId);
    }
}