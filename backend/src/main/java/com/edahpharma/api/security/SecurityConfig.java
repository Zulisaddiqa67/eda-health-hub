package com.edahpharma.api.security;

import lombok.RequiredArgsConstructor;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationProvider;
import org.springframework.security.config.annotation.method.configuration.EnableMethodSecurity;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.annotation.web.configurers.AbstractHttpConfigurer;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

@Configuration
@EnableWebSecurity
@EnableMethodSecurity
@RequiredArgsConstructor
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthFilter;
    private final RateLimitFilter rateLimitFilter;
    private final AuthenticationProvider authenticationProvider;

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http) throws Exception {
        http
                .csrf(AbstractHttpConfigurer::disable)
                .cors(cors -> cors.configurationSource(request -> {
                    var corsConfiguration = new org.springframework.web.cors.CorsConfiguration();
                    corsConfiguration.setAllowedOriginPatterns(java.util.List.of(
                            "http://localhost:[*]",
                            "http://127.0.0.1:[*]",
                            "http://172.22.160.1:[*]",
                            "http://172.*:[*]",
                            "http://192.168.*:[*]",
                            "https://edhatech.vjoinlife.com",
                            "http://edhatech.vjoinlife.com"
                    ));
                    corsConfiguration.setAllowedMethods(java.util.List.of("GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"));
                    corsConfiguration.setAllowedHeaders(java.util.List.of("*"));
                    corsConfiguration.setAllowCredentials(true);
                    return corsConfiguration;
                }))
                .authorizeHttpRequests(req -> req
                        .requestMatchers("/api/v1/categories/**").permitAll()
                        .requestMatchers("/api/v1/auth/**").permitAll()
                        .requestMatchers("/api/v1/public/**").permitAll()
                        .requestMatchers("/api/files/public/**").permitAll()
                        .requestMatchers("/api/files/public-proxy/**").permitAll()
                    .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/branches/nearby").permitAll()

                        // Schedule Rules
                        .requestMatchers("/api/v1/schedules/**").hasAnyRole("CHAIN_ADMIN", "BRANCH_ADMIN", "BRANCH_STAFF", "SUPER_ADMIN", "DOCTOR")

                        // Public read for medicines and products (GET only)
                        .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/medicines/**").permitAll()
                        .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/products/**").permitAll()
                        .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/branches/**").hasAnyRole("CLIENT", "CHAIN_ADMIN", "BRANCH_ADMIN", "BRANCH_STAFF", "SUPER_ADMIN")
                        
                        // Recent searches for authenticated users
                        .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/recent-searches").authenticated()
                        .requestMatchers(org.springframework.http.HttpMethod.GET, "/api/v1/recent-searches/**").authenticated()
                        .requestMatchers(org.springframework.http.HttpMethod.POST, "/api/v1/recent-searches").authenticated()
                        .requestMatchers(org.springframework.http.HttpMethod.POST, "/api/v1/recent-searches/**").authenticated()
                        
                        // Client addresses endpoints
                        .requestMatchers("/api/v1/addresses").authenticated()
                        .requestMatchers("/api/v1/addresses/**").authenticated()
                        
                        // Hierarchical RBAC
                        .requestMatchers("/api/v1/client/**").hasAnyRole("CLIENT", "SUPER_ADMIN")
                        .requestMatchers("/api/v1/branch/**").hasAnyRole("CHAIN_ADMIN", "BRANCH_ADMIN", "BRANCH_STAFF", "SUPER_ADMIN")
                        .requestMatchers("/api/v1/branches/**").hasAnyRole("CHAIN_ADMIN", "BRANCH_ADMIN", "BRANCH_STAFF", "SUPER_ADMIN")
                        .requestMatchers("/api/v1/branch/documents/**").hasAnyRole("CHAIN_ADMIN", "BRANCH_ADMIN", "BRANCH_STAFF", "SUPER_ADMIN")
                        .requestMatchers("/api/v1/medicines/**").hasAnyRole("CHAIN_ADMIN", "BRANCH_ADMIN", "BRANCH_STAFF", "SUPER_ADMIN")
                        .requestMatchers("/api/v1/products/**").hasAnyRole("CHAIN_ADMIN", "BRANCH_ADMIN", "BRANCH_STAFF", "SUPER_ADMIN")
                        .requestMatchers("/api/v1/driver/**").hasAnyRole("DRIVER", "RIDER", "SUPER_ADMIN")
                        .requestMatchers("/api/v1/admin/**").hasRole("SUPER_ADMIN")
                        
                        .anyRequest().authenticated()
                )
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                .authenticationProvider(authenticationProvider)
                .addFilterBefore(rateLimitFilter, UsernamePasswordAuthenticationFilter.class)
                .addFilterBefore(jwtAuthFilter, UsernamePasswordAuthenticationFilter.class);

        return http.build();
    }
}
