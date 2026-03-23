package com.example.Business.management.service;

import com.example.Business.management.dto.PayrollDto;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.PayrollRecord;
import com.example.Business.management.repository.PayrollRecordRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class PayrollServiceImpl implements PayrollService {
    private final PayrollRecordRepository payrollRecordRepository;

    @Override
    public PayrollDto processPayrollPeriod(UUID periodId) {
        // Placeholder implementation
        throw new UnsupportedOperationException("Not yet implemented");
    }

    @Override
    public PayrollDto approvePayrollPeriod(UUID periodId, UUID approverId) {
        // Placeholder implementation
        throw new UnsupportedOperationException("Not yet implemented");
    }

    @Override
    public PayrollDto getPayrollPeriod(UUID periodId) {
        Objects.requireNonNull(periodId, "Period ID cannot be null");
        PayrollRecord record = payrollRecordRepository.findById(periodId)
                .orElseThrow(() -> new ResourceNotFoundException("Payroll period not found"));
        return convertToDto(record);
    }

    @Override
    public List<PayrollDto> getAllPayrollPeriods() {
        return payrollRecordRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    private PayrollDto convertToDto(PayrollRecord record) {
        PayrollDto dto = new PayrollDto();
        dto.setId(record.getId());
        if (record.getPayrollPeriod() != null) {
            dto.setPayrollPeriodId(record.getPayrollPeriod().getId());
            dto.setPeriodName(record.getPayrollPeriod().getPeriodName());
        }
        if (record.getEmployee() != null && record.getEmployee().getUser() != null) {
            dto.setEmployeeId(record.getEmployee().getId());
            dto.setEmployeeName(record.getEmployee().getUser().getFirstName() + " " + record.getEmployee().getUser().getLastName());
        }
        dto.setBasicSalary(record.getBasicSalary());
        dto.setOvertimeAmount(record.getOvertimeAmount());
        dto.setBonusAmount(record.getBonusAmount());
        dto.setAllowanceAmount(record.getAllowanceAmount());
        dto.setGrossSalary(record.getGrossSalary());
        dto.setTaxDeduction(record.getTaxDeduction());
        dto.setOtherDeductions(record.getOtherDeductions());
        dto.setNetSalary(record.getNetSalary());
        dto.setStatus(record.getStatus());
        dto.setPaymentDate(record.getPaymentDate());
        return dto;
    }
}

