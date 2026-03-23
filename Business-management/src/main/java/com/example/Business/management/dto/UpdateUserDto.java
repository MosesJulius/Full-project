package com.example.Business.management.dto;

import lombok.Data;
import java.util.UUID;

@Data
public class UpdateUserDto {
    private String firstName;
    private String lastName;
    private String phone;
    private UUID roleId;
    private String department;
    private String address;
    private Boolean isActive;
    
       
}

