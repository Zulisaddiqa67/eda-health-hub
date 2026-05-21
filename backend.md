# EDA Health Hub - Backend Documentation

This document provides a comprehensive overview of the backend architecture, technologies, and configuration used to drive the REST API for the EDAH-PHARMA application.

## 1. Technologies & Architecture
- **Framework:** Spring Boot 3.3.0
- **Language:** Java 21
- **Packaging:** WAR (Web Application Archive)
- **Database:** MySQL
- **Build Tool:** Maven

## 2. Core Dependencies & Libraries
- **Web & API:** `spring-boot-starter-web` for building RESTful endpoints.
- **Persistence:** `spring-boot-starter-jdbc` for database interactions.
- **Security:** 
  - `spring-boot-starter-security` for robust access control.
  - `jjwt` (Java JWT) for token-based authentication and authorization.
- **Validation:** `spring-boot-starter-validation` for validating incoming request payloads.
- **Mapping & Utilities:** 
  - `lombok` to reduce Java boilerplate (getters, setters, constructors).
  - `mapstruct` for mapping between Entities and Data Transfer Objects (DTOs).
- **Security Enhancements:**
  - `tika-core` (Apache Tika) for strict file type validation on uploads.
  - `bucket4j-core` for API rate limiting to prevent abuse.
- **Environment Management:** `dotenv-java` for loading configuration from `.env` files.

## 3. Directory Structure
- `src/main/java/com/...` - Core application source code.
- `uploads/` - Directory designated for storing uploaded files (e.g., prescriptions).
- `.env` - Environment variables configuration file.
- `pom.xml` - Maven project object model managing dependencies and build profiles.
- `EDAH_PHARMA_APIs.postman_collection.json` - Postman collection containing all the necessary API endpoints for testing.

## 4. Environment Variables Configuration
The application relies on a `.env` file (and Docker environment variables during deployment) with critical configurations such as:
- Database connection details (`DB_HOST`, `DB_PORT`, `DB_USERNAME`, `DB_PASSWORD`).
- Security keys (e.g., JWT secrets).

## 5. Build and Deployment
- The backend relies on Maven for dependency management and building (`mvnw`, `mvnw.cmd`).
- In the development environment, it is orchestrated via `docker-compose`, running on port `8081` (mapped from `8080` internally).
- Spring Boot DevTools is included for live reloading during local development.

---

## Changelog

### May 21, 2026
- **Auth Updates:** Added `chainId` (from `branchChainId`) to `UserResponse` across all authentication and user endpoints (`AuthenticationService`, `UserController`) so the frontend has the manager's chain context.
- **Product Variants Update:** Added `price` and `stockQuantity` directly to `ProductVariantRequest`. Updated `ProductService` to map these fields when saving variant children. This guarantees that variant pricing and stock are saved to `chain_product_details` even when no specific branches are selected during product publish.

### May 5, 2026
- No backend changes in this session. All updates were frontend-only (logo integration across layout components).
