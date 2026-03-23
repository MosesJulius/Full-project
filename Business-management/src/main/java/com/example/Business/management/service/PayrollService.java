package com.example.Business.management.service;

import com.example.Business.management.dto.PayrollDto;

import java.util.List;
import java.util.UUID;

public interface PayrollService {
    PayrollDto processPayrollPeriod(UUID periodId);
    PayrollDto approvePayrollPeriod(UUID periodId, UUID approverId);
    PayrollDto getPayrollPeriod(UUID periodId);
    List<PayrollDto> getAllPayrollPeriods();
}

