package com.pro.backend.controller;

import com.pro.backend.entity.User;
import com.pro.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@RequiredArgsConstructor
public class AdminController {

    private final UserRepository userRepository;

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String,Object>> adminDashboard(@AuthenticationPrincipal UserDetails userDetails){
        return ResponseEntity.ok(Map.of(
                "message" , "Welcome to admin Dashboard",
                "email" ,    userDetails.getUsername(),
                "role",       userDetails.getAuthorities().iterator().next().getAuthority(),
                "access",   "This data is only visible to admin.🔒"
                ));
    }

    @GetMapping("/users")
    public ResponseEntity<List<Map<String,Object>>> getAllUsers(){
        List<User> users = userRepository.findAll();
        List<Map<String,Object>> result = users.stream()
                .map(u -> Map.<String, Object>of(
                        "id",       u.getId(),
                        "fullName", u.getFullName(),
                        "email",    u.getEmail(),
                        "role",     u.getRole().name()
                ))
                .toList();

        return ResponseEntity.ok(result);
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats(){
        long totalUsers = userRepository.count();
        long adminCount = userRepository.findAll().stream()
                .filter(u->u.getRole().name().equals("ROLE_ADMIN")).count();

        long userCount = totalUsers - adminCount;

        return ResponseEntity.ok(Map.of(
                "totalUsers",  totalUsers,
                "adminCount",  adminCount,
                "userCount",   userCount,
                "serverStatus", "Running ✅"
        ));
    }
}
