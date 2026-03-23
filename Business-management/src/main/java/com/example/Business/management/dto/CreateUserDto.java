package com.example.Business.management.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import lombok.Data;
import java.util.UUID;

@Data
public class CreateUserDto {
    @NotBlank
    @Email
    private String email;
    
    @NotBlank
    private String password;
    
    @NotBlank
    private String firstName;
    
    @NotBlank
    private String lastName;
    // Address and department are optional on frontend; make them optional here
    private String address;

    private String department;

    @NotBlank
    private String phone;
    private UUID roleId;
    // Accept role name (e.g., "ADMIN") from frontend when UUID isn't available
    private String roleName;
    
}

