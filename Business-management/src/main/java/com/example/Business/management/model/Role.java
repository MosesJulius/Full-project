package com.example.Business.management.model;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "roles")
@Getter
@Setter
public class Role extends com.example.Business.management.model.BaseEntity {

    @Column(unique = true, nullable = false)
    private String name;

    private String description;

    @Column(columnDefinition = "jsonb")
    private String permissions; // JSON string of permissions
}