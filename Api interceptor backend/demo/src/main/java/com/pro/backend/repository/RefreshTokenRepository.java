package com.pro.backend.repository;

import com.pro.backend.entity.RefreshToken;
import com.pro.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Modifying;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface RefreshTokenRepository extends JpaRepository<RefreshToken,Long> {


    /**
     * Find a refresh token by its string value.
     * Used when client sends the token to get a new access token.
     */
    Optional<RefreshToken> findByToken(String token);

    /**
     * Delete all tokens for a user (used on logout or new login).
     * Ensures only ONE active refresh token per user.
     */
    @Modifying(clearAutomatically = true)
    @Query("DELETE FROM RefreshToken rt WHERE rt.user = :user")
    void deleteByUser(@Param("user") User user);
}
