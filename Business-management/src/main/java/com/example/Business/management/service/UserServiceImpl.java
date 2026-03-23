package com.example.Business.management.service;

import com.example.Business.management.dto.CreateUserDto;
import com.example.Business.management.dto.UpdateUserDto;
import com.example.Business.management.dto.UserDto;
import com.example.Business.management.exception.ResourceNotFoundException;
import com.example.Business.management.model.Role;
import com.example.Business.management.model.User;
import com.example.Business.management.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Objects;
import java.util.UUID;
import java.util.stream.Collectors;

@Slf4j
@Service
@RequiredArgsConstructor
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final RoleService roleService;
    private final BranchService branchService;
    private final PasswordEncoder passwordEncoder;

    @Override
    @Transactional
    public UserDto createUser(CreateUserDto createUserDto) {
        try {
            if (userRepository.existsByEmail(createUserDto.getEmail())) {
                throw new IllegalArgumentException("User with email " + createUserDto.getEmail() + " already exists");
            }

            User user = new User();
            user.setEmail(createUserDto.getEmail());
            user.setPasswordHash(passwordEncoder.encode(createUserDto.getPassword()));
            user.setFirstName(createUserDto.getFirstName());
            user.setLastName(createUserDto.getLastName());
            user.setPhone(createUserDto.getPhone());
            user.setDepartment(createUserDto.getDepartment());
            user.setAddress(createUserDto.getAddress());

            // Allow frontend to send either a roleId (UUID) or a roleName (string)
            Role role = null;
            if (createUserDto.getRoleId() != null) {
                role = roleService.getRoleEntityById(createUserDto.getRoleId());
            } else if (createUserDto.getRoleName() != null && !createUserDto.getRoleName().isEmpty()) {
                role = roleService.getRoleEntityByName(createUserDto.getRoleName());
            } else {
                throw new IllegalArgumentException("Role must be provided (roleId or roleName)");
            }
            user.setRole(role);

            User savedUser = userRepository.save(user);
            return convertToDto(savedUser);
        } catch (Exception e) {
            log.error("Error creating user with email: {}", createUserDto.getEmail(), e);
            throw e;
        }
    }

    @Override
    public UserDto getUserById(UUID id) {

        Objects.requireNonNull(id, "User ID cannot be null");

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        return convertToDto(user);
    }

    @Override
    public List<UserDto> getAllUsers() {
        return userRepository.findAll().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<UserDto> getUsersByRole(String roleName) {
        return userRepository.findByRoleName(roleName).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<UserDto> getUsersByBranch(UUID branchId) {

        Objects.requireNonNull(branchId, "Branch ID cannot be null");

        return userRepository.findByBranchId(branchId).stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<UserDto> getActiveUsers() {
        return userRepository.findByIsActiveTrue().stream()
                .map(this::convertToDto)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public UserDto updateUser(UUID id, UpdateUserDto updateUserDto) {

        Objects.requireNonNull(id, "User ID cannot be null");

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        user.setFirstName(updateUserDto.getFirstName());
        user.setLastName(updateUserDto.getLastName());
        user.setPhone(updateUserDto.getPhone());

        if (updateUserDto.getRoleId() != null) {
            Role role = roleService.getRoleEntityById(updateUserDto.getRoleId());
            user.setRole(role);
        }

        user.setDepartment(updateUserDto.getDepartment());
        user.setAddress(updateUserDto.getAddress());

        user.setIsActive(updateUserDto.getIsActive());

        User updatedUser = userRepository.save(user);
        return convertToDto(updatedUser);
    }

    @Override
    @Transactional
    public void deactivateUser(UUID id) {

        Objects.requireNonNull(id, "User ID cannot be null");

        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        user.setIsActive(false);
        userRepository.save(user);
    }

    @Override
    public User getUserEntityById(UUID id) {

        Objects.requireNonNull(id, "User ID cannot be null");

        return userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
    }

    private UserDto convertToDto(User user) {

        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setEmail(user.getEmail());
        dto.setFirstName(user.getFirstName());
        dto.setLastName(user.getLastName());
        dto.setPhone(user.getPhone());

        dto.setRoleId(user.getRole().getId());
        dto.setRoleName(user.getRole().getName());
        dto.setAddress(user.getAddress());
        dto.setDepartment(user.getDepartment());

        dto.setIsActive(user.getIsActive());
        dto.setLastLogin(user.getLastLogin());
        dto.setCreatedAt(user.getCreatedAt());

        return dto;
    }
}
