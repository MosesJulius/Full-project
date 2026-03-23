package com.example.Business.management.service;

import com.example.Business.management.dto.CreatePurchaseOrderDto;
import com.example.Business.management.dto.PurchaseItemDto;
import com.example.Business.management.dto.PurchaseOrderDto;
import com.example.Business.management.dto.PurchaseOrderItemDto;
import com.example.Business.management.dto.ReceiveItemDto;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Product;
import com.example.Business.management.model.PurchaseOrder;
import com.example.Business.management.model.PurchaseOrderItem;
import com.example.Business.management.model.Supplier;
import com.example.Business.management.model.User;
import com.example.Business.management.repository.PurchaseOrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.lang.NonNull;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PurchaseService {
    private final PurchaseOrderRepository purchaseOrderRepository;
    private final SupplierService supplierService;
    private final ProductService productService;
    private final InventoryService inventoryService;
    private final UserService userService;

    public PurchaseOrderDto createPurchaseOrder(CreatePurchaseOrderDto dto, UUID userId) {
        Supplier supplier = supplierService.getSupplierEntityById(dto.getSupplierId());
        User user = userService.getUserEntityById(userId);

        PurchaseOrder po = new PurchaseOrder();
        po.setPoNumber(generatePONumber());
        po.setSupplier(supplier);
        po.setOrderDate(LocalDate.now());
        po.setExpectedDeliveryDate(dto.getExpectedDeliveryDate());
        po.setStatus("draft");
        po.setNotes(dto.getNotes());
        po.setCreatedBy(user);

        BigDecimal subtotal = BigDecimal.ZERO;
        for (PurchaseItemDto itemDto : dto.getItems()) {
            Product product = productService.getProductEntityById(itemDto.getProductId());
            PurchaseOrderItem item = new PurchaseOrderItem();
            item.setPurchaseOrder(po);
            item.setProduct(product);
            item.setQuantity(itemDto.getQuantity());
            item.setUnitPrice(itemDto.getUnitCost());
            item.setTotalPrice(itemDto.getQuantity().multiply(itemDto.getUnitCost()));

            po.getItems().add(item);
            subtotal = subtotal.add(item.getTotalPrice());
        }

        po.setSubtotal(subtotal);
        po.setTaxAmount(subtotal.multiply(BigDecimal.valueOf(0.18))); // 18% tax
        po.setTotalAmount(subtotal.add(po.getTaxAmount()));

        return convertToDto(purchaseOrderRepository.save(po));
    }

    public PurchaseOrderDto receiveGoods(@NonNull UUID poId, List<ReceiveItemDto> receiveItems, @NonNull UUID userId) {
        PurchaseOrder po = purchaseOrderRepository.findById(poId)
                .orElseThrow(() -> new ResourceNotFoundException("Purchase order not found"));

        for (ReceiveItemDto receiveItem : receiveItems) {
            PurchaseOrderItem item = po.getItems().stream()
                    .filter(i -> i.getId().equals(receiveItem.getItemId()))
                    .findFirst()
                    .orElseThrow(() -> new ResourceNotFoundException("Item not found"));

            item.setReceivedQuantity(receiveItem.getReceivedQuantity());

            // Update inventory
            if (receiveItem.getReceivedQuantity().compareTo(BigDecimal.ZERO) > 0) {
                inventoryService.updateStock(
                        item.getProduct().getId(),
                        receiveItem.getReceivedQuantity(),
                        "in",
                        poId,
                        userId
                );
            }
        }

        // Check if all items received
        boolean allReceived = po.getItems().stream()
                .allMatch(item -> item.getReceivedQuantity().compareTo(item.getQuantity()) >= 0);

        po.setStatus(allReceived ? "received" : "partial");
        return convertToDto(purchaseOrderRepository.save(po));
    }

    public List<PurchaseOrderDto> getAllPurchaseOrders() {
        return purchaseOrderRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    public PurchaseOrderDto getPurchaseOrderById(@NonNull UUID id) {
        PurchaseOrder po = purchaseOrderRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Purchase order not found"));
        return convertToDto(po);
    }

    private String generatePONumber() {
        String timestamp = String.valueOf(System.currentTimeMillis());
        return "PO-" + timestamp.substring(timestamp.length() - 8);
    }

    private PurchaseOrderDto convertToDto(PurchaseOrder po) {
        PurchaseOrderDto dto = new PurchaseOrderDto();
        dto.setId(po.getId());
        dto.setPoNumber(po.getPoNumber());
        if (po.getSupplier() != null) {
            dto.setSupplierId(po.getSupplier().getId());
            dto.setSupplierName(po.getSupplier().getName());
        }
        dto.setOrderDate(po.getOrderDate());
        dto.setExpectedDeliveryDate(po.getExpectedDeliveryDate());
        dto.setSubtotal(po.getSubtotal());
        dto.setTaxAmount(po.getTaxAmount());
        dto.setTotalAmount(po.getTotalAmount());
        dto.setStatus(po.getStatus());
        dto.setNotes(po.getNotes());
        if (po.getCreatedBy() != null) {
            dto.setCreatedById(po.getCreatedBy().getId());
            dto.setCreatedByName(po.getCreatedBy().getFirstName() + " " + po.getCreatedBy().getLastName());
        }
        if (po.getApprovedBy() != null) {
            dto.setApprovedById(po.getApprovedBy().getId());
            dto.setApprovedByName(po.getApprovedBy().getFirstName() + " " + po.getApprovedBy().getLastName());
        }
        dto.setItems(po.getItems().stream().map(this::convertItemToDto).collect(Collectors.toList()));
        return dto;
    }

    private PurchaseOrderItemDto convertItemToDto(PurchaseOrderItem item) {
        PurchaseOrderItemDto dto = new PurchaseOrderItemDto();
        dto.setId(item.getId());
        if (item.getProduct() != null) {
            dto.setProductId(item.getProduct().getId());
            dto.setProductName(item.getProduct().getName());
            dto.setProductSku(item.getProduct().getSku());
        }
        dto.setQuantity(item.getQuantity());
        dto.setReceivedQuantity(item.getReceivedQuantity() != null ? item.getReceivedQuantity() : BigDecimal.ZERO);
        dto.setUnitCost(item.getUnitPrice());
        dto.setTotalCost(item.getTotalPrice());
        return dto;
    }

    public PurchaseOrderDto updatePurchaseOrderStatus(UUID id, String status, UUID userId) {
        throw new UnsupportedOperationException("Unimplemented method 'updatePurchaseOrderStatus'");
    }
}