package com.edahpharma.api.security;

import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.Duration;
import java.util.Map;
import java.util.concurrent.ConcurrentHashMap;

@Component
public class RateLimitFilter extends OncePerRequestFilter {

    // Cache to hold a bucket for each IP address
    private final Map<String, Bucket> cache = new ConcurrentHashMap<>();

    // Limit rules: 50 requests per minute per IP
    private Bucket createNewBucket() {
        Bandwidth limit = Bandwidth.builder()
                .capacity(50)
                .refillGreedy(50, Duration.ofMinutes(1))
                .build();
                
        return Bucket.builder()
                .addLimit(limit)
                .build();
    }

    private Bucket resolveBucket(HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        return cache.computeIfAbsent(ip, k -> createNewBucket());
    }

    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain)
            throws ServletException, IOException {
        
        // ONLY apply rate limiting to authentication endpoints (e.g., login/register)
        String path = request.getRequestURI();
        if (!path.startsWith("/api/v1/auth/")) {
            // Skip rate limiter, let the request pass through normally
            filterChain.doFilter(request, response);
            return;
        }

        Bucket bucket = resolveBucket(request);
        
        if (bucket.tryConsume(1)) {
            // Token consumed successfully, proceed with request
            filterChain.doFilter(request, response);
        } else {
            // No tokens left, reject the request
            response.setStatus(HttpStatus.TOO_MANY_REQUESTS.value());
            response.setContentType("application/json");
            response.getWriter().write("{\"error\": \"Too many requests. Please try again in a minute.\"}");
        }
    }
}
