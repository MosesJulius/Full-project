package com.example.Business.management.controller;

import com.example.Business.management.dto.CreatePurchaseOrderDto;
import com.example.Business.management.dto.PurchaseOrderDto;
import com.example.Business.management.dto.ReceiveItemDto;
import com.example.Business.management.service.PurchaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/purchases")
@RequiredArgsConstructor
public class PurchaseController {
    private final PurchaseService purchaseService;

    @PostMapping("/orders")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public PurchaseOrderDto createPurchaseOrder(@RequestBody CreatePurchaseOrderDto dto,
                                                @AuthenticationPrincipal UUID userId) {
        return purchaseService.createPurchaseOrder(dto, userId);
    }

    @PostMapping("/orders/{id}/receive")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public PurchaseOrderDto receiveGoods(@PathVariable UUID id,
                                         @RequestBody List<ReceiveItemDto> receiveItems,
                                         @AuthenticationPrincipal UUID userId) {
        return purchaseService.receiveGoods(id, receiveItems, userId);
    }

    @GetMapping("/orders")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public List<PurchaseOrderDto> getPurchaseOrders() {
        return purchaseService.getAllPurchaseOrders();
    }

    @PutMapping("/orders/{id}/status")
    @PreAuthorize("hasAnyRole('ADMIN','MANAGER')")
    public PurchaseOrderDto updatePurchaseStatus(@PathVariable UUID id, @RequestParam String status,
                                                 @AuthenticationPrincipal UUID userId) {
        return purchaseService.updatePurchaseOrderStatus(id, status, userId);
    }
}