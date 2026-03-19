package com.pro.backend.service;

import com.pro.backend.entity.RefreshToken;
import com.pro.backend.entity.User;
import com.pro.backend.repository.RefreshTokenRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class RefreshTokenService {
    @Value("${jwt.refresh-token.expiry}")
    private Long refreshTokenExpiry;

    private final RefreshTokenRepository refreshTokenRepository;

    @Transactional
    public RefreshToken createRefreshToken(User user){

        //STEP 1 :delete old token (if any) for this user
        refreshTokenRepository.deleteByUser(user);

        // Step 2: ✅ CRITICAL — force the DELETE to hit the DB NOW
        // Without this, Hibernate may batch DELETE + INSERT together,
        // and the unique constraint (user_id) will throw a duplicate key error.
        refreshTokenRepository.flush();

        RefreshToken refreshToken = RefreshToken.builder()
                .token(UUID.randomUUID().toString())
                .user(user)
                .expiryDate(Instant.now().plusMillis(refreshTokenExpiry))
                .build();

        return refreshTokenRepository.save(refreshToken);
    }

    //find a refresh token by its string value
    public Optional<RefreshToken> findByToken(String token){
        return refreshTokenRepository.findByToken(token);
    }

    //verify refreshToken  //12-13<0 means expired
    public RefreshToken verifyExpiration(RefreshToken token){
        if(token.getExpiryDate().compareTo(Instant.now())<0){
           refreshTokenRepository.delete(token);
           throw new RuntimeException(
                   "Refresh token has expired.Please sign in again."
           );
        }

        return token;
    }

    @Transactional
    public void deleteByUser(User user){
        refreshTokenRepository.deleteByUser(user);
    }

}

/**
 * ✅ REFRESH TOKEN SERVICE
 *
 * Manages the lifecycle of refresh tokens:
 *
 * CREATE  → On login/register: generate a UUID, store in DB with expiry
 * VERIFY  → When client asks for new access token: check token exists + not expired
 * DELETE  → On logout: remove token from DB (revoke access)
 *
 * Why UUID for refresh token (not JWT)?
 *   - JWTs are stateless (can't revoke without blacklist)
 *   - UUID in DB = easy to revoke by deleting the record
 *   - Simpler and more secure for long-lived tokens
 */


/**
 * Create a new refresh token for the user.
 * Deletes any existing token first (one active token per user).
 *
 * ⚠️ FIX: We must call flush() after deleteByUser() and before save().
 *
 * WHY? Both delete + insert happen inside the same @Transactional method.
 * Hibernate batches SQL operations and may send the INSERT before the DELETE
 * reaches the database — causing a unique constraint violation on user_id.
 *
 * flush() forces Hibernate to immediately send the DELETE to the DB,
 * so the old row is gone before the new INSERT arrives.
 */