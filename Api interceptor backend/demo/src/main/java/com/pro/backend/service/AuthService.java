package com.pro.backend.service;

import com.pro.backend.dto.AuthResponse;
import com.pro.backend.dto.LoginRequest;
import com.pro.backend.dto.RefreshTokenRequest;
import com.pro.backend.dto.RegisterRequest;
import com.pro.backend.entity.RefreshToken;
import com.pro.backend.entity.Role;
import com.pro.backend.entity.User;
import com.pro.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final RefreshTokenService refreshTokenService;
    private final AuthenticationManager authenticationManager;

    /**
     * 📝 REGISTER
     *
     * Steps:
     * 1. Check if email already exists
     * 2. Hash the password (never store plain text!)
     * 3. Save user to DB
     * 4. Generate access token (JWT) + refresh token (UUID in DB)
     * 5. Return both tokens to frontend
     */

    public AuthResponse register(RegisterRequest request){
        //Step 1: check for duplicate email
        if(userRepository.existsByEmail(request.getEmail()))
            throw new RuntimeException("Email already registered: " + request.getEmail());

        Role role = "ADMIN".equalsIgnoreCase(request.getRole())
                ? Role.ROLE_ADMIN
                : Role.ROLE_USER;

        User user = User.builder()
                .fullName(request.getFullName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .role(role)
                .build();

        userRepository.save(user);

        //Step 4 generated token
        String accessToken =  jwtService.generateToken(user);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(user);


        //Step 5: Return response
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken.getToken())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().name())
                .build();
    }

    /**
     * 🔐 LOGIN
     *
     * Steps:
     * 1. Use Spring Security's AuthenticationManager to verify credentials
     *    (it calls UserDetailsService + PasswordEncoder internally)
     * 2. If valid, load user from DB
     * 3. Generate new access token + refresh token
     * 4. Return tokens to frontend
     */

    public AuthResponse login(LoginRequest request){
        // Step 1 : Authenticate - throw BadCredentialsException
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );

        //Step2: Load user( we know it exist because auth passed)
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(()->new RuntimeException("User not found"));

        //Step 3: generate token
        String accessToken = jwtService.generateToken(user);
        RefreshToken refreshToken = refreshTokenService.createRefreshToken(user);

        //Step 4: Return response
        return AuthResponse.builder()
                .accessToken(accessToken)
                .refreshToken(refreshToken.getToken())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().name())
                .build();
    }


    /**
     * 🔄 REFRESH TOKEN
     *
     * Called when access token expires (every 15 minutes).
     * Frontend sends the refresh token → gets a new access token.
     *
     * Steps:
     * 1. Find refresh token in DB by its UUID string
     * 2. Check it hasn't expired
     * 3. Generate a new access token for the associated user
     * 4. Return the new access token (refresh token stays the same)
     */

    public AuthResponse refreshToken(RefreshTokenRequest request){
        //step 1 and 2 : find and verify refresh token
        RefreshToken refreshToken = refreshTokenService
                .findByToken(request.getRefreshToken())
                .orElseThrow(()-> new RuntimeException("Refresh token not found. please login again."));

        refreshTokenService.verifyExpiration(refreshToken);

        //Step 3: generate new access token
        User user = refreshToken.getUser();
        String newAccessToken = jwtService.generateToken(user);

        return AuthResponse.builder()
                .accessToken(newAccessToken)
                .refreshToken(refreshToken.getToken())
                .email(user.getEmail())
                .fullName(user.getFullName())
                .role(user.getRole().name())
                .build();
    }

    public void logout(String email){
        User user  = userRepository.findByEmail(email)
                .orElseThrow(()-> new RuntimeException("User not found"));
        refreshTokenService.deleteByUser(user);
    }
}
