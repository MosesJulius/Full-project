package com.example.Business.management.service;

import com.example.Business.management.dto.StockMovementDto;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Product;
import com.example.Business.management.model.StockMovement;
import com.example.Business.management.model.User;
import com.example.Business.management.model.Warehouse;
import com.example.Business.management.repository.StockMovementRepository;
import com.example.Business.management.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StockMovementServiceImpl implements StockMovementService {

    private final StockMovementRepository stockMovementRepository;
    private final ProductRepository productRepository;
    private final ProductService productService;
    private final WarehouseService warehouseService;
    private final UserService userService;

    @Override
    @Transactional
    public void recordStockMovement(UUID productId, UUID warehouseId, String movementType,
                                    Double quantity, String referenceType, UUID referenceId,
                                    String notes, UUID userId) {

        Objects.requireNonNull(productId, "Product ID cannot be null");
        Objects.requireNonNull(movementType, "Movement type cannot be null");
        Objects.requireNonNull(quantity, "Quantity cannot be null");
        Objects.requireNonNull(userId, "User ID cannot be null");

        Product product = productService.getProductEntityById(productId);
        Warehouse warehouse = (warehouseId != null)
                ? warehouseService.getWarehouseEntityById(warehouseId)
                : null;
        User user = userService.getUserEntityById(userId);

        BigDecimal previousStock = product.getCurrentStock();
        BigDecimal quantityBD = BigDecimal.valueOf(quantity);
        BigDecimal newStock;

        if ("in".equalsIgnoreCase(movementType) || "purchase".equalsIgnoreCase(movementType)) {
            newStock = previousStock.add(quantityBD);
        } else {
            newStock = previousStock.subtract(quantityBD);
        }

        StockMovement movement = new StockMovement();
        movement.setProduct(product);
        movement.setWarehouse(warehouse);
        movement.setMovementType(movementType);
        movement.setQuantity(quantityBD);
        movement.setPreviousStock(previousStock);
        movement.setNewStock(newStock);
        movement.setReferenceType(referenceType);
        movement.setReferenceId(referenceId);
        movement.setNotes(notes);
        movement.setCreatedBy(user);

        stockMovementRepository.save(movement);

        // Update product stock
        product.setCurrentStock(newStock);
        productRepository.save(product);
    }

    @Override
    public List<StockMovementDto> getStockMovementsByProduct(UUID productId) {
        Objects.requireNonNull(productId, "Product ID cannot be null");

        return stockMovementRepository.findByProductIdOrderByCreatedAtDesc(productId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<StockMovementDto> getStockMovementsByWarehouse(UUID warehouseId) {
        Objects.requireNonNull(warehouseId, "Warehouse ID cannot be null");

        return stockMovementRepository.findByWarehouseIdOrderByCreatedAtDesc(warehouseId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<StockMovementDto> getStockMovementsByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        Objects.requireNonNull(startDate, "Start date cannot be null");
        Objects.requireNonNull(endDate, "End date cannot be null");

        return stockMovementRepository.findByCreatedAtBetweenOrderByCreatedAtDesc(startDate, endDate).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public StockMovementDto getStockMovementById(UUID id) {
        Objects.requireNonNull(id, "Stock movement ID cannot be null");

        StockMovement movement = stockMovementRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Stock movement not found with id: " + id));

        return convertToDto(movement);
    }

    private StockMovementDto convertToDto(StockMovement movement) {
        StockMovementDto dto = new StockMovementDto();

        dto.setId(movement.getId());

        if (movement.getProduct() != null) {
            dto.setProductId(movement.getProduct().getId());
            dto.setProductName(movement.getProduct().getName());
        }

        dto.setMovementType(movement.getMovementType());
        dto.setQuantity(movement.getQuantity());
        dto.setPreviousStock(movement.getPreviousStock());
        dto.setNewStock(movement.getNewStock());
        dto.setMovementDate(movement.getCreatedAt());
        dto.setReferenceType(movement.getReferenceType());
        dto.setReferenceId(movement.getReferenceId());
        dto.setNotes(movement.getNotes());

        if (movement.getCreatedBy() != null) {
            dto.setUserId(movement.getCreatedBy().getId());
            dto.setUserName(movement.getCreatedBy().getFirstName() + " " + movement.getCreatedBy().getLastName());
        }

        return dto;
    }
}
