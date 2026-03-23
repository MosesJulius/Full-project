package com.example.Business.management.service;

import com.example.Business.management.model.Customer;

import java.util.UUID;

public interface CustomerService {
    Customer getCustomerEntityById(UUID customerId);
}

