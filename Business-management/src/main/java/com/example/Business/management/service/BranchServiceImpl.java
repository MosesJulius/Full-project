package com.example.Business.management.service;

import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Branch;
import com.example.Business.management.repository.BranchRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class BranchServiceImpl implements BranchService {
    private final BranchRepository branchRepository;

    @Override
    public Branch getBranchEntityById(UUID branchId) {
        Objects.requireNonNull(branchId, "Branch ID cannot be null");
        return branchRepository.findById(branchId)
                .orElseThrow(() -> new ResourceNotFoundException("Branch not found with id: " + branchId));
    }
}

