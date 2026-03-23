package com.example.Business.management.service;

import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Role;
import com.example.Business.management.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Objects;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RoleServiceImpl implements RoleService {
    private final RoleRepository roleRepository;

    @Override
    public Role getRoleEntityById(UUID roleId) {
        Objects.requireNonNull(roleId, "Role ID cannot be null");
        return roleRepository.findById(roleId)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found with id: " + roleId));
    }

    @Override
    public Role getRoleEntityByName(String roleName) {
        Objects.requireNonNull(roleName, "Role name cannot be null");
        String normalized = roleName.trim().toUpperCase();
        return roleRepository.findByName(normalized)
            .orElseThrow(() -> new ResourceNotFoundException("Role not found with name: " + roleName));
    }
}

