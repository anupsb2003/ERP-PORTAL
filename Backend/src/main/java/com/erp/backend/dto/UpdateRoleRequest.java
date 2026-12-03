package com.erp.backend.dto;

import com.erp.backend.entity.Role;
import jakarta.validation.constraints.NotNull;

public record UpdateRoleRequest(

    @NotNull
    Role role

) {}