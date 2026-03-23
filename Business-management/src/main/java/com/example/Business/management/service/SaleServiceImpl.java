package com.example.Business.management.service;

import com.example.Business.management.dto.CreateSaleDto;
import com.example.Business.management.dto.SaleDto;
import com.example.Business.management.dto.SaleItemDto;
import com.example.Business.management.dto.UserDto;
import com.example.Business.management.model.*;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.repository.SaleRepository;

import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;
import java.util.Objects;

@Service
@RequiredArgsConstructor
public class SaleServiceImpl implements SaleService {

    private final SaleRepository saleRepository;
    private final ProductService productService;
    private final CustomerService customerService;
    private final UserService userService;
    private final BranchService branchService;
    private final InventoryService inventoryService;

    @Override
    @Transactional
    public SaleDto createSale(CreateSaleDto createSaleDto, UUID userId) {
        String saleNumber = generateSaleNumber();

        UserDto userDto = userService.getUserById(userId);
        User user = new User();
        user.setId(userDto.getId());
        

        Sale sale = new Sale();
        sale.setSaleNumber(saleNumber);
        sale.setSaleDate(LocalDateTime.now());
        sale.setUser(user);
        sale.setNotes(createSaleDto.getNotes());

        if (createSaleDto.getCustomerId() != null) {
            Customer customer = customerService.getCustomerEntityById(createSaleDto.getCustomerId());
            sale.setCustomer(customer);
        }

        BigDecimal subtotal = BigDecimal.ZERO;
        BigDecimal totalTax = BigDecimal.ZERO;
        BigDecimal totalDiscount = BigDecimal.ZERO;

        for (SaleItemDto itemDto : createSaleDto.getItems()) {
            Product product = productService.getProductEntityById(itemDto.getProductId());

            if (product.getCurrentStock().compareTo(itemDto.getQuantity()) < 0) {
                throw new IllegalArgumentException("Insufficient stock for product: " + product.getName());
            }

            SaleItem item = new SaleItem();
            item.setSale(sale);
            item.setProduct(product);
            item.setQuantity(itemDto.getQuantity());
            item.setUnitPrice(itemDto.getUnitPrice());
            item.setDiscountPercentage(itemDto.getDiscountPercentage());

            BigDecimal itemTotal = itemDto.getQuantity().multiply(itemDto.getUnitPrice());
            BigDecimal discountAmount = itemTotal.multiply(itemDto.getDiscountPercentage().divide(BigDecimal.valueOf(100)));
            BigDecimal itemAfterDiscount = itemTotal.subtract(discountAmount);
            BigDecimal taxAmount = itemAfterDiscount.multiply(itemDto.getTaxPercentage().divide(BigDecimal.valueOf(100)));
            BigDecimal finalTotal = itemAfterDiscount.add(taxAmount);

            item.setDiscountAmount(discountAmount);
            item.setTaxAmount(taxAmount);
            item.setTotalPrice(finalTotal);

            sale.getItems().add(item);

            subtotal = subtotal.add(itemTotal);
            totalDiscount = totalDiscount.add(discountAmount);
            totalTax = totalTax.add(taxAmount);
        }

        BigDecimal totalAmount = subtotal.subtract(totalDiscount).add(totalTax);

        sale.setSubtotal(subtotal);
        sale.setDiscountAmount(totalDiscount);
        sale.setTaxAmount(totalTax);
        sale.setTotalAmount(totalAmount);
        sale.setBalance(totalAmount);
        sale.setStatus("completed");

        Sale savedSale = saleRepository.save(sale);

        for (SaleItemDto itemDto : createSaleDto.getItems()) {
            inventoryService.updateStock(itemDto.getProductId(), itemDto.getQuantity().negate(),
                    "sale", savedSale.getId(), userId);
        }

        return convertToDto(savedSale);
    }

    @Override
    public SaleDto getSaleById(UUID id) {
        Objects.requireNonNull(id, "Sale ID cannot be null");
        Sale sale = saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found with id: " + id));
        return convertToDto(sale);
    }

    @Override
    public SaleDto getSaleByNumber(String saleNumber) {
        Sale sale = saleRepository.findBySaleNumber(saleNumber)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found with number: " + saleNumber));
        return convertToDto(sale);
    }

    @Override
    public List<SaleDto> getAllSales() {
        return saleRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<SaleDto> getSalesByCustomer(UUID customerId) {
        Objects.requireNonNull(customerId, "Customer ID cannot be null");
        return saleRepository.findByCustomerId(customerId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<SaleDto> getSalesByDateRange(LocalDateTime startDate, LocalDateTime endDate) {
        return saleRepository.findBySaleDateBetween(startDate, endDate).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public SaleDto updateSaleStatus(UUID id, String status) {
        Objects.requireNonNull(id, "Sale ID cannot be null");
        Sale sale = saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found with id: " + id));
        sale.setStatus(status);
        return convertToDto(saleRepository.save(sale));
    }

    @Override
    @Transactional
    public SaleDto processPayment(UUID saleId, BigDecimal amount, String paymentMethod) {
        Objects.requireNonNull(saleId, "Sale ID cannot be null");
        Sale sale = saleRepository.findById(saleId)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found with id: " + saleId));

        BigDecimal newAmountPaid = sale.getAmountPaid().add(amount);
        BigDecimal newBalance = sale.getTotalAmount().subtract(newAmountPaid);

        sale.setAmountPaid(newAmountPaid);
        sale.setBalance(newBalance);

        if (newBalance.compareTo(BigDecimal.ZERO) == 0) {
            sale.setPaymentStatus("paid");
        } else if (newAmountPaid.compareTo(BigDecimal.ZERO) > 0) {
            sale.setPaymentStatus("partial");
        }

        return convertToDto(saleRepository.save(sale));
    }

    @Override
    @Transactional
    public void cancelSale(UUID id) {
        Objects.requireNonNull(id, "Sale ID cannot be null");

        Sale sale = saleRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Sale not found with id: " + id));

        if ("cancelled".equalsIgnoreCase(sale.getStatus())) {
            throw new IllegalArgumentException("Sale is already cancelled");
        }

        sale.setStatus("cancelled");
        saleRepository.save(sale);

        for (SaleItem item : sale.getItems()) {
            inventoryService.updateStock(
                    item.getProduct().getId(),
                    item.getQuantity(),
                    "sale_return",
                    sale.getId(),
                    sale.getUser().getId()
            );
        }
    }

    @Override
    public SalesSummaryDto getSalesSummary(LocalDateTime startDate, LocalDateTime endDate) {
        BigDecimal totalSales = saleRepository.getTotalSalesBetweenDates(startDate, endDate);
        Long totalTransactions = saleRepository.getSalesCountBetweenDates(startDate, endDate);

        BigDecimal safeTotalSales = totalSales != null ? totalSales : BigDecimal.ZERO;

        SalesSummaryDto summary = new SalesSummaryDto();
        summary.setTotalSales(safeTotalSales);
        summary.setTotalTransactions(totalTransactions != null ? totalTransactions : 0L);
        summary.setAverageSale(totalTransactions != null && totalTransactions > 0 ?
        safeTotalSales.divide(BigDecimal.valueOf(totalTransactions), 2, RoundingMode.HALF_UP) :
        BigDecimal.ZERO);


        return summary;
    }

    private String generateSaleNumber() {
        String timestamp = String.valueOf(System.currentTimeMillis());
        return "SALE-" + timestamp.substring(timestamp.length() - 8);
    }

    private SaleDto convertToDto(Sale sale) {
        SaleDto dto = new SaleDto();
        dto.setId(sale.getId());
        dto.setSaleNumber(sale.getSaleNumber());

        if (sale.getCustomer() != null) {
            dto.setCustomerId(sale.getCustomer().getId());
            dto.setCustomerName(sale.getCustomer().getName());
        }

        dto.setSaleDate(sale.getSaleDate());
        dto.setDueDate(sale.getDueDate());
        dto.setSubtotal(sale.getSubtotal());
        dto.setTaxAmount(sale.getTaxAmount());
        dto.setDiscountAmount(sale.getDiscountAmount());
        dto.setTotalAmount(sale.getTotalAmount());
        dto.setAmountPaid(sale.getAmountPaid());
        dto.setBalance(sale.getBalance());
        dto.setStatus(sale.getStatus());
        dto.setPaymentStatus(sale.getPaymentStatus());
        dto.setNotes(sale.getNotes());
        dto.setUserId(sale.getUser().getId());
        dto.setUserName(sale.getUser().getFirstName() + " " + sale.getUser().getLastName());

        if (sale.getBranch() != null) {
            dto.setBranchId(sale.getBranch().getId());
            dto.setBranchName(sale.getBranch().getName());
        }

        List<SaleItemDto> itemDtos = sale.getItems().stream()
                .map(this::convertItemToDto)
                .collect(Collectors.toList());
        dto.setItems(itemDtos);

        return dto;
    }

    private SaleItemDto convertItemToDto(SaleItem item) {
        SaleItemDto dto = new SaleItemDto();
        dto.setProductId(item.getProduct().getId());
        dto.setQuantity(item.getQuantity());
        dto.setUnitPrice(item.getUnitPrice());
        dto.setDiscountPercentage(item.getDiscountPercentage());
        dto.setTaxPercentage(item.getTaxPercentage() != null ? item.getTaxPercentage() : BigDecimal.ZERO);
        return dto;
    }
}
