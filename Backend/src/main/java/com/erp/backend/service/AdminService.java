package com.erp.backend.service;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import com.erp.backend.dto.UserResponse;
import com.erp.backend.entity.Role;
import com.erp.backend.entity.User;
import com.erp.backend.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class AdminService {

    private final UserRepository userRepository;

    // Get all registered users
    public List<UserResponse> getAllUsers() {

        return userRepository.findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }

    // Update user role
    @Transactional
    public UserResponse updateUserRole(
            Long userId,
            Role newRole,
            String adminEmail) {

        User admin = userRepository
                .findByEmail(adminEmail)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.UNAUTHORIZED,
                        "Administrator not found"
                    )
                );

        // Verify administrator permissions
        if (admin.getRole() != Role.ADMIN) {

            throw new ResponseStatusException(
                HttpStatus.FORBIDDEN,
                "Only administrators can change roles"
            );
        }

        if (newRole == null) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Role is required"
            );
        }

        User targetUser = userRepository
                .findById(userId)
                .orElseThrow(() ->
                    new ResponseStatusException(
                        HttpStatus.NOT_FOUND,
                        "User not found"
                    )
                );

        // Prevent changing own role
        if (admin.getId().equals(targetUser.getId())) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "You cannot change your own role"
            );
        }

        // Prevent removing the last administrator
        if (targetUser.getRole() == Role.ADMIN
                && newRole == Role.STUDENT
                && userRepository.countByRole(Role.ADMIN) <= 1) {

            throw new ResponseStatusException(
                HttpStatus.BAD_REQUEST,
                "Cannot remove the last administrator"
            );
        }

        targetUser.setRole(newRole);

        User updatedUser = userRepository.save(targetUser);

        return toResponse(updatedUser);
    }

    // Convert entity into DTO
    private UserResponse toResponse(User user) {

        return new UserResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole().name()
        );
    }
}