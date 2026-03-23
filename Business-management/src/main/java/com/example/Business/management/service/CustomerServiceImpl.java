package com.example.Business.management.service;

import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Customer;
import com.example.Business.management.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class CustomerServiceImpl implements CustomerService {
    private final CustomerRepository customerRepository;

    @Override
    public Customer getCustomerEntityById(UUID customerId) {
        Objects.requireNonNull(customerId, "Customer ID cannot be null");
        return customerRepository.findById(customerId)
                .orElseThrow(() -> new ResourceNotFoundException("Customer not found with id: " + customerId));
    }
}

