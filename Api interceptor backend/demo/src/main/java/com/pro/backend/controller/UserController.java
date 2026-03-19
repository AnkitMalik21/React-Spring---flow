package com.pro.backend.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.mvc.method.annotation.ResponseBodyEmitter;

import java.util.Map;
import java.util.Objects;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @GetMapping("/dashboard")
    public ResponseEntity<Map<String,Object>> userDashboard(@AuthenticationPrincipal UserDetails userDetails){
        return ResponseEntity.ok(Map.of(
                "message" , "Welcome to User Dashboard!",
                "email" , userDetails.getUsername(),
                "role" , Objects.requireNonNull(userDetails.getAuthorities().iterator().next().getAuthority()),
                "access" , "This data is visible to all authenticated users."

        ));
    }

    /**
     * GET /api/user/profile
     * Returns the profile of the currently logged-in user.
     */
    @GetMapping("/profile")
    public ResponseEntity<Map<String,Object>> getProfile(
            @AuthenticationPrincipal UserDetails userDetails
    ){
        return ResponseEntity.ok(Map.of(
                "email" , userDetails.getUsername(),
                "role" , Objects.requireNonNull(userDetails.getAuthorities().iterator().next().getAuthority()),
                "status","Active"
        ));
    }
}
