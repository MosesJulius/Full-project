package com.example.Business.management.config;

import com.example.Business.management.model.Role;
import com.example.Business.management.repository.RoleRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;

    @Override
    public void run(String... args) throws Exception {
        initializeRoles();
    }

    private void initializeRoles() {
        // Define default roles
        String[] roleNames = {"ADMIN", "MANAGER", "CASHIER", "ACCOUNTANT", "HR", "USER"};
        String[] descriptions = {
            "Administrator with full system access",
            "Manager with supervisory privileges",
            "Cashier for POS operations",
            "Accountant for financial management",
            "Human Resources personnel",
            "Regular system user"
        };

        for (int i = 0; i < roleNames.length; i++) {
            String roleName = roleNames[i];
            if (!roleRepository.findByName(roleName).isPresent()) {
                Role role = new Role();
                role.setName(roleName);
                role.setDescription(descriptions[i]);
                roleRepository.save(role);
                log.info("Created role: {}", roleName);
            }
        }
    }
}
