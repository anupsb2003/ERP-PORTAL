package com.erp.backend.controller;

import java.security.Principal;
import java.util.List;
import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import com.erp.backend.dto.CreateStudentRequest;
import com.erp.backend.dto.UpdateStudentRequest;
import com.erp.backend.dto.UpdateRoleRequest;
import com.erp.backend.dto.UserResponse;

import com.erp.backend.entity.Role;
import com.erp.backend.repository.UserRepository;

import com.erp.backend.service.AdminService;
import com.erp.backend.service.StudentService;

import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;

    private final AdminService adminService;

    private final StudentService studentService;


    // Dashboard statistics

    @GetMapping("/dashboard")
    public Map<String, Object> getDashboard() {

        return Map.of(
            "message", "Welcome Admin",
            "totalStudents",
                userRepository.countByRole(Role.STUDENT),
            "totalAdmins",
                userRepository.countByRole(Role.ADMIN)
        );
    }


    // Get all students

    @GetMapping("/students")
    public List<UserResponse> getAllStudents() {

        return studentService.getAllStudents();
    }


    // Get individual student

    @GetMapping("/students/{id}")
    public UserResponse getStudentById(
            @PathVariable Long id) {

        return studentService.getStudentById(id);
    }


    // Add new student

    @PostMapping("/students")
    @ResponseStatus(HttpStatus.CREATED)
    public UserResponse addStudent(
            @Valid @RequestBody
            CreateStudentRequest request) {

        return studentService.addStudent(request);
    }


    // Edit student details

    @PutMapping("/students/{id}")
    public UserResponse updateStudent(
            @PathVariable Long id,
            @Valid @RequestBody
            UpdateStudentRequest request) {

        return studentService.updateStudent(
            id,
            request
        );
    }


    // Get all users for role management

    @GetMapping("/users")
    public List<UserResponse> getAllUsers() {

        return adminService.getAllUsers();
    }


    // Update user role

    @PatchMapping("/users/{id}/role")
    public UserResponse updateRole(
            @PathVariable Long id,
            @Valid @RequestBody
            UpdateRoleRequest request,
            Principal principal) {

        return adminService.updateUserRole(
            id,
            request.role(),
            principal.getName()
        );
    }
}