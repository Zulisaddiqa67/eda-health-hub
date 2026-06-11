package com.edahpharma.api.service;

import com.edahpharma.api.dto.product.ProductBranchStockRequest;
import com.edahpharma.api.dto.product.ProductRequest;
import com.edahpharma.api.dto.product.ProductResponse;
import com.edahpharma.api.dto.product.ProductVariantRequest;
import com.edahpharma.api.entity.User;
import com.edahpharma.api.entity.enums.Role;
import com.edahpharma.api.exception.ResourceNotFoundException;
import com.edahpharma.api.model.Branch;
import com.edahpharma.api.model.BranchStockPrice;
import com.edahpharma.api.model.ChainProductDetail;
import com.edahpharma.api.model.Product;
import com.edahpharma.api.model.StockLedgerEntry;
import com.edahpharma.api.repository.BranchRepository;
import com.edahpharma.api.repository.BranchStockPriceRepository;
import com.edahpharma.api.repository.CategoryRepository;
import com.edahpharma.api.repository.ChainProductDetailsRepository;
import com.edahpharma.api.repository.ProductRepository;
import com.edahpharma.api.repository.StockLedgerRepository;
import com.edahpharma.api.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductService {

    private final ProductRepository productRepository;
    private final BranchRepository branchRepository;
    private final BranchStockPriceRepository branchStockPriceRepository;
    private final CategoryRepository categoryRepository;
    private final ChainProductDetailsRepository chainProductDetailsRepository;
    private final StockLedgerRepository stockLedgerRepository;
    private final UserRepository userRepository;

    public List<ProductResponse> getAllProducts() {
        return listProductsForCurrentUser().stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public ProductResponse getProductById(String id) {
        Product product = findProductByIdForCurrentUser(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        return mapToResponse(product);
    }

    public List<ProductResponse> searchProducts(String query, int limit) {
        int safeLimit = Math.max(1, Math.min(limit, 50));
        return searchProductsForCurrentUser(query, safeLimit).stream()
                .map(this::mapToResponse)
                .collect(Collectors.toList());
    }

    public List<ProductResponse> fetchProducts(String query, int limit) {
        int safeLimit = Math.max(1, Math.min(limit, 100));
        if (query == null || query.trim().isEmpty()) {
            return listProductsForCurrentUser().stream()
                    .limit(safeLimit)
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());
        }
        return searchProducts(query, safeLimit);
    }

    public List<ProductResponse> getNearbyProducts(java.math.BigDecimal latitude, java.math.BigDecimal longitude, double radiusMeters, int limit, String category, String branchId) {
        if (latitude == null || longitude == null) {
            return List.of();
        }

        int safeLimit = Math.max(1, Math.min(limit, 100));
        double safeRadius = radiusMeters > 0 ? radiusMeters : 25000;
        int branchLimit = Math.max(1, Math.min(safeLimit, 10));

        // Resolve category to category IDs (including subcategories)
        List<String> categoryIds = null;
        if (category != null && !category.trim().isEmpty()) {
            String categoryStr = category.trim();
            // Try to find category by ID first (UUID format), then by name
            if (categoryStr.matches("[a-f0-9\\-]{36}")) {
                // Looks like a UUID, treat as category ID
                categoryIds = categoryRepository.findAllCategoryIdsWithSubcategories(categoryStr);
            } else {
                // Treat as category name - keep existing behavior
                categoryIds = null; // Will use the old category name filtering
            }
        }

        if (branchId != null && !branchId.isBlank()) {
            Branch selectedBranch = branchRepository.findById(branchId).orElse(null);
            if (selectedBranch == null) {
                return List.of();
            }

            List<Product> products;
            if (categoryIds != null && !categoryIds.isEmpty()) {
                products = productRepository.findAllByBranchIdAndCategoryIds(branchId, categoryIds);
            } else {
                products = category == null || category.trim().isEmpty()
                        ? productRepository.findAllByBranchId(branchId)
                        : productRepository.findAllByBranchIdAndCategory(branchId, category.trim());
            }

            List<ProductResponse> responses = products.stream()
                    .limit(safeLimit)
                    .map(this::mapToResponse)
                    .collect(Collectors.toList());

            for (ProductResponse response : responses) {
                response.setBranchId(selectedBranch.getBranchId());
                response.setBranchName(selectedBranch.getBranchName());
            }

            return responses;
        }

        List<Branch> branches = branchRepository.findNearby(latitude, longitude, safeRadius, branchLimit);
        if (branches.isEmpty()) {
            return List.of();
        }

        List<String> branchIds = branches.stream()
                .map(Branch::getBranchId)
                .filter(id -> id != null && !id.isBlank())
                .toList();
        if (branchIds.isEmpty()) {
            return List.of();
        }

        List<com.edahpharma.api.model.BranchStockPrice> branchPrices = branchStockPriceRepository.findByBranchIdsAndItemType(branchIds, "PRODUCT");
        List<ProductResponse> responses = new ArrayList<>();

        for (com.edahpharma.api.model.BranchStockPrice branchPrice : branchPrices) {
            if (branchPrice.getItemId() == null || branchPrice.getItemId().isBlank() || branchPrice.getBranchId() == null || branchPrice.getBranchId().isBlank()) {
                continue;
            }
            Optional<Product> productOpt = productRepository.findById(branchPrice.getItemId());
            if (productOpt.isEmpty()) {
                continue;
            }
            Product product = productOpt.get();
            if (!matchesCategory(product, category, categoryIds)) {
                continue;
            }

            Branch branch = branchRepository.findById(branchPrice.getBranchId()).orElse(null);
            ProductResponse response = ProductResponse.builder()
                    .productId(product.getProductId())
                    .productName(product.getProductName())
                    .productSku(product.getProductSku())
                    .productType(product.getProductType())
                    .categoryId(product.getCategoryId())
                    .categoryName(product.getCategoryName())
                    .brandName(product.getBrandName())
                    .manufacturer(product.getManufacturer())
                    .activeSalt(product.getActiveSalt())
                    .saltStrength(product.getSaltStrength())
                    .dosageForm(product.getDosageForm())
                    .packSize(product.getPackSize())
                    .description(product.getDescription())
                    .fileId(product.getFileId())
                    .price(branchPrice.getPrice() != null ? branchPrice.getPrice() : product.getPrice())
                    .minPrice(branchPrice.getPrice() != null ? branchPrice.getPrice() : product.getMinPrice())
                    .maxPrice(branchPrice.getPrice() != null ? branchPrice.getPrice() : product.getMaxPrice())
                    .discountPrice(product.getDiscountPrice())
                    .stockQuantity(branchPrice.getStocks())
                    .minStockLevel(branchPrice.getMinStock())
                    .imageUrl(product.getImageUrl())
                    .imageUrls(productRepository.findImageUrls(product.getProductId()))
                    .barcode(product.getProductSku())
                    .isPrescriptionRequired(product.getIsPrescriptionRequired())
                    .status(product.getStatus())
                    .branchId(branchPrice.getBranchId())
                    .branchName(branch != null ? branch.getBranchName() : branchPrice.getBranchId())
                    .createdBy(product.getCreatedBy())
                    .createdAt(product.getCreatedAt())
                    .updatedAt(product.getUpdatedAt())
                    .build();
            responses.add(response);
            if (responses.size() >= safeLimit) {
                break;
            }
        }

        return responses;
    }

    private boolean matchesCategory(Product product, String category, List<String> categoryIds) {
        if (product == null) {
            return false;
        }
        if (categoryIds != null && !categoryIds.isEmpty()) {
            return product.getCategoryId() != null && categoryIds.contains(product.getCategoryId());
        }
        if (category == null || category.trim().isEmpty()) {
            return true;
        }
        String normalized = category.trim().toLowerCase();
        return (product.getCategoryName() != null && product.getCategoryName().toLowerCase().contains(normalized))
                || (product.getProductType() != null && product.getProductType().toLowerCase().contains(normalized))
                || (product.getBrandName() != null && product.getBrandName().toLowerCase().contains(normalized));
    }

    public List<ProductBranchStockRequest> getBranchPricingByItemId(String itemId) {
        if (itemId == null || itemId.isBlank()) {
            return List.of();
        }
        return branchStockPriceRepository.findByItemId(itemId, "PRODUCT").stream()
                .map(row -> ProductBranchStockRequest.builder()
                        .branchId(row.getBranchId())
                        .stocks(row.getStocks())
                        .price(row.getPrice())
                        .build())
                .collect(Collectors.toList());
    }

    public ProductResponse createProduct(ProductRequest request) {
        String createdBy = getAuthenticatedUserId();
        Product saved = upsertProduct(null, request, createdBy);
        Product hydrated = productRepository.findById(saved.getProductId()).orElse(saved);
        return mapToResponse(hydrated);
    }

    public ProductResponse updateProduct(String id, ProductRequest request) {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        String actor = getAuthenticatedUserId();
        Product saved = upsertProduct(existing, request, actor);
        Product hydrated = productRepository.findById(saved.getProductId()).orElse(saved);
        return mapToResponse(hydrated);
    }

    public void deleteProduct(String id) {
        Product existing = findProductByIdForCurrentUser(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));

        List<String> itemIdsToDelete = new ArrayList<>();
        itemIdsToDelete.add(existing.getProductId());
        List<String> variantIds = productRepository.findVariantIdsByParentProductId(existing.getProductId());
        if (variantIds != null && !variantIds.isEmpty()) {
            itemIdsToDelete.addAll(variantIds.stream()
                    .filter(variantId -> variantId != null && !variantId.isBlank())
                    .collect(Collectors.toList()));
        }

        User currentUser = findAuthenticatedUser().orElse(null);
        if (currentUser == null) {
            for (String itemId : itemIdsToDelete) {
                productRepository.deleteById(itemId);
            }
            return;
        }

        Role role = currentUser.getRole();

        if (role == Role.CHAIN_ADMIN || role == Role.SUPER_ADMIN) {
            String chainId = resolveChainIdForUser(currentUser);
            for (String itemId : itemIdsToDelete) {
                if (chainId != null && !chainId.isBlank()) {
                    chainProductDetailsRepository.deleteByChainIdAndProductId(chainId, itemId);
                } else {
                    chainProductDetailsRepository.deleteByProductId(itemId);
                }
            }
            for (String itemId : itemIdsToDelete) {
                productRepository.deleteById(itemId);
            }
            return;
        }

        if (role == Role.BRANCH_ADMIN || role == Role.BRANCH_STAFF) {
            String branchId = resolveAssignedBranchId(currentUser);
            if (branchId == null || branchId.isBlank()) {
                return;
            }
            for (String itemId : itemIdsToDelete) {
                branchStockPriceRepository.deleteByBranchAndItem(branchId, itemId, "PRODUCT");
            }
            return;
        }

        throw new IllegalArgumentException("You are not allowed to delete products.");
    }

    public void updateBranchPricing(String id, List<ProductBranchStockRequest> branchPricing) {
        Product existing = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found with id: " + id));
        User currentUser = findAuthenticatedUser().orElse(null);
        if (!canManageBranchAssignments(currentUser)) {
            return;
        }

        List<ProductBranchStockRequest> effectivePricing = branchPricing;
        if (currentUser != null && currentUser.getRole() == Role.BRANCH_ADMIN) {
            String assignedBranchId = resolveAssignedBranchId(currentUser);
            if (assignedBranchId == null || assignedBranchId.isBlank()) {
                return;
            }
            effectivePricing = branchPricing == null
                    ? List.of()
                    : branchPricing.stream()
                        .filter(p -> p != null && assignedBranchId.equals(p.getBranchId()))
                        .collect(Collectors.toList());
        }

        String actor = getAuthenticatedUserId();
        persistBranchPricing(existing.getProductId(), effectivePricing, null, null, actor);
    }

    private String getAuthenticatedUserId() {
        String principal = getAuthenticatedPrincipal();
        return findAuthenticatedUser()
                .map(u -> u.getId())
                .orElse(principal);
    }

    private String getAuthenticatedPrincipal() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        if (authentication == null) {
            return null;
        }
        return authentication.getName();
    }

    private Optional<User> findAuthenticatedUser() {
        String principal = getAuthenticatedPrincipal();
        if (principal == null || principal.isBlank() || "anonymousUser".equalsIgnoreCase(principal)) {
            return Optional.empty();
        }

        Optional<User> byPhone = userRepository.findByPhone(principal);
        if (byPhone.isPresent()) {
            return byPhone;
        }
        return userRepository.findByEmail(principal);
    }

    private boolean shouldScopeByChain(User user) {
        return user != null && (user.getRole() == Role.CHAIN_ADMIN || user.getRole() == Role.BRANCH_ADMIN);
    }

    private boolean canManageBranchAssignments(User user) {
        return user != null && (user.getRole() == Role.CHAIN_ADMIN || user.getRole() == Role.SUPER_ADMIN || user.getRole() == Role.BRANCH_ADMIN);
    }

    private boolean isChainLevelAssigner(User user) {
        return user != null && (user.getRole() == Role.CHAIN_ADMIN || user.getRole() == Role.SUPER_ADMIN);
    }

    private boolean shouldUseBranchLevelProductSettings(User user) {
        return user != null && (user.getRole() == Role.BRANCH_ADMIN || user.getRole() == Role.BRANCH_STAFF);
    }

    private List<Product> listProductsForCurrentUser() {
        Optional<User> userOpt = findAuthenticatedUser();
        if (userOpt.isPresent() && shouldScopeByChain(userOpt.get())) {
            String chainId = resolveChainIdForUser(userOpt.get());
            if (chainId != null && !chainId.isBlank()) {
                return productRepository.findAllByChainId(chainId);
            }
            return List.of();
        }
        return productRepository.findAll();
    }

    private List<Product> searchProductsForCurrentUser(String query, int limit) {
        Optional<User> userOpt = findAuthenticatedUser();
        if (userOpt.isPresent() && shouldScopeByChain(userOpt.get())) {
            String chainId = resolveChainIdForUser(userOpt.get());
            if (chainId != null && !chainId.isBlank()) {
                return productRepository.searchByKeywordAndChainId(query, limit, chainId);
            }
            return List.of();
        }
        return productRepository.searchByKeyword(query, limit);
    }

    private Optional<Product> findProductByIdForCurrentUser(String id) {
        Optional<User> userOpt = findAuthenticatedUser();
        if (userOpt.isPresent() && shouldScopeByChain(userOpt.get())) {
            String chainId = resolveChainIdForUser(userOpt.get());
            if (chainId != null && !chainId.isBlank()) {
                return productRepository.findByIdAndChainId(id, chainId);
            }
            return Optional.empty();
        }
        return productRepository.findById(id);
    }

    private String resolveChainIdForUser(User user) {
        if (user == null) {
            return null;
        }

        if (user.getBranchChainId() != null && !user.getBranchChainId().isBlank()) {
            return user.getBranchChainId();
        }

        String assignedBranchId = user.getBranchId();
        if (assignedBranchId == null || assignedBranchId.isBlank()) {
            assignedBranchId = userRepository.findPrimaryBranchIdByUserId(user.getId()).orElse(null);
        }
        if (assignedBranchId == null || assignedBranchId.isBlank()) {
            return null;
        }

        return branchRepository.findById(assignedBranchId)
                .map(Branch::getBranchChainId)
                .filter(chainId -> chainId != null && !chainId.isBlank())
                .orElse(null);
    }

    private String resolveAssignedBranchId(User user) {
        if (user == null) {
            return null;
        }
        if (user.getBranchId() != null && !user.getBranchId().isBlank()) {
            return user.getBranchId();
        }
        return userRepository.findPrimaryBranchIdByUserId(user.getId()).orElse(null);
    }

    private Product applyBranchLevelOverrides(Product product) {
        User currentUser = findAuthenticatedUser().orElse(null);
        if (product == null || !shouldUseBranchLevelProductSettings(currentUser)) {
            return product;
        }

        String branchId = resolveAssignedBranchId(currentUser);
        if (branchId == null || branchId.isBlank()) {
            return product;
        }

        return branchStockPriceRepository.findByBranchAndItem(branchId, product.getProductId(), "PRODUCT")
                .map(branchStock -> {
                    product.setStockQuantity(branchStock.getStocks());
                    if (branchStock.getPrice() != null) {
                        product.setPrice(branchStock.getPrice());
                        product.setMinPrice(branchStock.getPrice());
                        product.setMaxPrice(branchStock.getPrice());
                    }
                    if (branchStock.getMinStock() != null) {
                        product.setMinStockLevel(branchStock.getMinStock());
                    }
                    if (branchStock.getStatus() != null && !branchStock.getStatus().isBlank()) {
                        product.setStatus(branchStock.getStatus());
                    }
                    return product;
                })
                .orElse(product);
    }

    private void persistManagerBranchProductSettings(Product saved, ProductRequest request, User currentUser, String actorUserId) {
        if (saved == null || saved.getProductId() == null || saved.getProductId().isBlank() || currentUser == null) {
            return;
        }

        String branchId = resolveAssignedBranchId(currentUser);
        if (branchId == null || branchId.isBlank()) {
            return;
        }

        BranchStockPrice existingRow = branchStockPriceRepository
                .findByBranchAndItem(branchId, saved.getProductId(), "PRODUCT")
                .orElse(null);

        String requestedStatus = defaultIfBlank(request.getStatus(), null);
        if (request.getPrice() == null && request.getMinStockLevel() == null && requestedStatus == null && existingRow == null) {
            return;
        }

        BranchStockPrice row = BranchStockPrice.builder()
                .branchId(branchId)
                .itemId(saved.getProductId())
                .itemType("PRODUCT")
            .status(requestedStatus != null
                ? requestedStatus
                : (existingRow != null && existingRow.getStatus() != null && !existingRow.getStatus().isBlank()
                    ? existingRow.getStatus()
                    : defaultIfBlank(saved.getStatus(), "ACTIVE")))
                .stocks(existingRow != null && existingRow.getStocks() != null ? existingRow.getStocks() : 0)
                .price(request.getPrice() != null
                        ? request.getPrice()
                        : (existingRow != null && existingRow.getPrice() != null ? existingRow.getPrice() : BigDecimal.ZERO))
                .minStock(request.getMinStockLevel() != null
                        ? request.getMinStockLevel()
                        : (existingRow != null ? existingRow.getMinStock() : 0))
                .createdBy(actorUserId)
                .build();
        branchStockPriceRepository.save(row);
    }

    private Product upsertProduct(Product existing, ProductRequest request, String actorUserId) {
        Product product = existing != null ? existing : Product.builder().build();
        User currentUser = findAuthenticatedUser().orElse(null);
        boolean branchLevelActor = shouldUseBranchLevelProductSettings(currentUser);

        if (request.getProductId() != null && !request.getProductId().isBlank() && (product.getProductId() == null || product.getProductId().isBlank())) {
            product.setProductId(request.getProductId().trim());
        }

        product.setProductName(defaultIfBlank(request.getProductName(), product.getProductName()));
        product.setProductSku(defaultIfBlank(request.getProductSku(), product.getProductSku()));
        product.setProductType(defaultIfBlank(request.getProductType(), product.getProductType() != null ? product.getProductType() : "WELLNESS"));
        product.setCategoryId(blankToNull(request.getCategoryId()));
        product.setBrandName(blankToNull(request.getBrandName()));
        product.setManufacturer(blankToNull(request.getManufacturer()));
        product.setActiveSalt(blankToNull(request.getActiveSalt()));
        product.setSaltStrength(blankToNull(request.getSaltStrength()));
        product.setDosageForm(blankToNull(request.getDosageForm()));
        product.setPackSize(blankToNull(request.getPackSize()));
        product.setDescription(blankToNull(request.getDescription()));
        product.setImageUrl(blankToNull(request.getImageUrl()));
        product.setFileId(blankToNull(request.getFileId()));
        product.setIsPrescriptionRequired(request.getIsPrescriptionRequired() != null
                ? request.getIsPrescriptionRequired()
                : (product.getIsPrescriptionRequired() != null ? product.getIsPrescriptionRequired() : Boolean.FALSE));
        if (branchLevelActor) {
            product.setStatus(defaultIfBlank(product.getStatus(), "ACTIVE"));
        } else {
            product.setStatus(defaultIfBlank(request.getStatus(), product.getStatus() != null ? product.getStatus() : "ACTIVE"));
        }
        if (product.getCreatedBy() == null || product.getCreatedBy().isBlank()) {
            product.setCreatedBy(actorUserId);
        }

        Product saved = productRepository.save(product);

        if (saved.getFileId() != null && !saved.getFileId().isBlank()) {
            productRepository.saveProductImage(saved.getProductId(), saved.getFileId());
        }

        if (shouldUseBranchLevelProductSettings(currentUser)) {
            persistManagerBranchProductSettings(saved, request, currentUser, actorUserId);
        } else {
            List<ProductBranchStockRequest> branchPricing = canManageBranchAssignments(currentUser)
                ? request.getBranchPricing()
                : null;
            persistBranchPricing(saved.getProductId(), branchPricing, request.getPrice(), request.getStockQuantity(), actorUserId);
            persistChainProductDetails(saved, request, actorUserId);

            String requestedStatus = defaultIfBlank(request.getStatus(), null);
            if (requestedStatus != null) {
                branchStockPriceRepository.updateStatusByItemIdAndType(saved.getProductId(), "PRODUCT", requestedStatus);
            }
        }

        if (request.getParentProductId() != null && !request.getParentProductId().isBlank()) {
            productRepository.unlinkVariantByVariantId(saved.getProductId());
            productRepository.linkVariant(request.getParentProductId(), saved.getProductId());
        }

        if (request.getVariants() != null && !request.getVariants().isEmpty()) {
            for (ProductVariantRequest variantRequest : request.getVariants()) {
                Product variantExisting = null;
                if (variantRequest.getProductId() != null && !variantRequest.getProductId().isBlank()) {
                    variantExisting = productRepository.findById(variantRequest.getProductId()).orElse(null);
                }

                ProductRequest childReq = ProductRequest.builder()
                        .productId(variantRequest.getProductId())
                        .productName(defaultIfBlank(variantRequest.getProductName(), saved.getProductName()))
                        .productSku(defaultIfBlank(variantRequest.getProductSku(), saved.getProductSku()))
                        .productType(defaultIfBlank(variantRequest.getProductType(), saved.getProductType()))
                        .categoryId(defaultIfBlank(variantRequest.getCategoryId(), saved.getCategoryId()))
                        .brandName(defaultIfBlank(variantRequest.getBrandName(), saved.getBrandName()))
                        .manufacturer(defaultIfBlank(variantRequest.getManufacturer(), saved.getManufacturer()))
                        .activeSalt(defaultIfBlank(variantRequest.getActiveSalt(), saved.getActiveSalt()))
                        .saltStrength(defaultIfBlank(variantRequest.getSaltStrength(), saved.getSaltStrength()))
                        .dosageForm(defaultIfBlank(variantRequest.getDosageForm(), saved.getDosageForm()))
                        .packSize(defaultIfBlank(variantRequest.getPackSize(), saved.getPackSize()))
                        .description(defaultIfBlank(variantRequest.getDescription(), saved.getDescription()))
                        .imageUrl(defaultIfBlank(variantRequest.getImageUrl(), saved.getImageUrl()))
                        .fileId(defaultIfBlank(variantRequest.getFileId(), saved.getFileId()))
                        .isPrescriptionRequired(variantRequest.getIsPrescriptionRequired() != null
                                ? variantRequest.getIsPrescriptionRequired()
                                : saved.getIsPrescriptionRequired())
                        .status(defaultIfBlank(variantRequest.getStatus(), saved.getStatus()))
                        .minStockLevel(variantRequest.getMinStockLevel())
                        .price(variantRequest.getPrice())
                        .stockQuantity(variantRequest.getStockQuantity())
                        .branchPricing(variantRequest.getBranchPricing())
                        .build();

                Product variantSaved = upsertProduct(variantExisting, childReq, actorUserId);
                productRepository.linkVariant(saved.getProductId(), variantSaved.getProductId());
            }
        }

        return saved;
    }

    private void persistBranchPricing(
            String itemId,
            List<ProductBranchStockRequest> pricing,
            BigDecimal fallbackPrice,
            Integer fallbackStocks,
            String actorUserId
    ) {
        if (itemId == null || itemId.isBlank()) {
            return;
        }

        User currentUser = findAuthenticatedUser().orElse(null);
        List<BranchStockPrice> existingRows = branchStockPriceRepository.findByItemIdAndItemType(itemId, "PRODUCT");
        Map<String, BranchStockPrice> existingByBranch = new HashMap<>();
        for (BranchStockPrice row : existingRows) {
            if (row != null && row.getBranchId() != null && !row.getBranchId().isBlank()) {
                existingByBranch.put(row.getBranchId(), row);
            }
        }

        // If frontend provides explicit branchPricing, trust it.
        if (pricing != null && !pricing.isEmpty()) {
            Map<String, ProductBranchStockRequest> incomingByBranch = new HashMap<>();
            for (ProductBranchStockRequest p : pricing) {
                if (p == null || p.getBranchId() == null || p.getBranchId().isBlank()) {
                    continue;
                }

                incomingByBranch.put(p.getBranchId(), p);
                BranchStockPrice existing = existingByBranch.get(p.getBranchId());
                int beforeStocks = existing != null && existing.getStocks() != null ? existing.getStocks() : 0;

                BranchStockPrice row = BranchStockPrice.builder()
                        .branchId(p.getBranchId())
                        .itemId(itemId)
                        .itemType("PRODUCT")
                        .stocks(p.getStocks() != null ? p.getStocks() : 0)
                        .price(p.getPrice() != null ? p.getPrice() : BigDecimal.ZERO)
                        .minStock(existing != null ? existing.getMinStock() : 0)
                        .createdBy(actorUserId)
                        .build();
                branchStockPriceRepository.save(row);

                recordStockLedger(itemId, p.getBranchId(), beforeStocks, row.getStocks(), row.getPrice(), actorUserId, null);
            }

            if (isChainLevelAssigner(currentUser)) {
                for (BranchStockPrice existing : existingRows) {
                    if (existing == null || existing.getBranchId() == null || existing.getBranchId().isBlank()) {
                        continue;
                    }
                    if (!incomingByBranch.containsKey(existing.getBranchId())) {
                        int beforeStocks = existing.getStocks() != null ? existing.getStocks() : 0;
                        branchStockPriceRepository.deleteByBranchAndItem(existing.getBranchId(), itemId, "PRODUCT");
                        recordStockLedger(itemId, existing.getBranchId(), beforeStocks, 0, existing.getPrice(), actorUserId, "Branch assignment removed");
                    }
                }
            }
            return;
        }

        // Otherwise, use chain context and propagate chain-level stock/price to all branches of the chain.
        if (fallbackPrice == null && fallbackStocks == null) {
            return;
        }

        // Chain id is stored on user (and expected to be present via JWT / user lookup).
        String chainId = userRepository.findById(actorUserId)
                .map(User::getBranchChainId)
                .orElse(null);

        if (chainId == null || chainId.isBlank()) {
            // fallback to primary branch if chain is missing
            String primaryBranchId = userRepository.findPrimaryBranchIdByUserId(actorUserId).orElse(null);
            if (primaryBranchId == null) return;

            BranchStockPrice existing = existingByBranch.get(primaryBranchId);
            int beforeStocks = existing != null && existing.getStocks() != null ? existing.getStocks() : 0;

            BranchStockPrice row = BranchStockPrice.builder()
                    .branchId(primaryBranchId)
                    .itemId(itemId)
                    .itemType("PRODUCT")
                    .stocks(fallbackStocks != null ? fallbackStocks : 0)
                    .price(fallbackPrice != null ? fallbackPrice : BigDecimal.ZERO)
                .minStock(existing != null ? existing.getMinStock() : 0)
                    .createdBy(actorUserId)
                    .build();
            branchStockPriceRepository.save(row);
            recordStockLedger(itemId, primaryBranchId, beforeStocks, row.getStocks(), row.getPrice(), actorUserId, null);
            return;
        }

        // Minimal safe approach without adding new repository dependencies:
        // write only to the primary branch. (This keeps chain_product_details correct.)
        // If you want to push to *all* branches, we need BranchRepository/JdbcTemplate injected here.
        String primaryBranchId = userRepository.findPrimaryBranchIdByUserId(actorUserId).orElse(null);
        if (primaryBranchId == null) return;

        BranchStockPrice existing = existingByBranch.get(primaryBranchId);
        int beforeStocks = existing != null && existing.getStocks() != null ? existing.getStocks() : 0;

        BranchStockPrice row = BranchStockPrice.builder()
                .branchId(primaryBranchId)
                .itemId(itemId)
                .itemType("PRODUCT")
                .stocks(fallbackStocks != null ? fallbackStocks : 0)
                .price(fallbackPrice != null ? fallbackPrice : BigDecimal.ZERO)
                .minStock(existing != null ? existing.getMinStock() : 0)
                .createdBy(actorUserId)
                .build();
        branchStockPriceRepository.save(row);
        recordStockLedger(itemId, primaryBranchId, beforeStocks, row.getStocks(), row.getPrice(), actorUserId, null);
    }

    private void recordStockLedger(String itemId, String branchId, int stockBefore, int stockAfter, BigDecimal price, String actorUserId, String remarks) {
        if (itemId == null || itemId.isBlank() || branchId == null || branchId.isBlank() || actorUserId == null || actorUserId.isBlank()) {
            return;
        }

        BigDecimal before = BigDecimal.valueOf(stockBefore);
        BigDecimal after = BigDecimal.valueOf(stockAfter);
        BigDecimal changed = after.subtract(before).abs();

        String operationType;
        if (stockAfter > stockBefore) {
            operationType = "ADD";
        } else if (stockAfter < stockBefore) {
            operationType = "SUBTRACT";
        } else {
            operationType = "ADJUSTMENT";
        }

        String parentProductId = productRepository.findParentProductId(itemId).orElse(itemId);
        String variantProductId = parentProductId.equals(itemId) ? null : itemId;

        stockLedgerRepository.save(StockLedgerEntry.builder()
                .productId(parentProductId)
                .productVariantId(variantProductId)
                .branchId(branchId)
                .operationType(operationType)
                .quantityChanged(changed)
                .stockBefore(before)
                .stockAfter(after)
            .price(price != null ? price : BigDecimal.ZERO)
                .remarks(remarks)
                .createdBy(actorUserId)
                .build());
    }


    private void persistChainProductDetails(Product saved, ProductRequest request, String actorUserId) {
        if (saved == null || saved.getProductId() == null || saved.getProductId().isBlank()) {
            return;
        }

        String chainId = userRepository.findById(actorUserId)
                .map(User::getBranchChainId)
                .orElse(null);
        if (chainId == null || chainId.isBlank()) {
            return;
        }

        int availableStocks = request.getStockQuantity() != null ? request.getStockQuantity() : 0;
        BigDecimal chainPrice = request.getPrice() != null ? request.getPrice() : BigDecimal.ZERO;


        ChainProductDetail detail = ChainProductDetail.builder()
                .chainId(chainId)
                .productId(saved.getProductId())
                .availableStocks(availableStocks)
                .minStocks(request.getMinStockLevel() != null ? request.getMinStockLevel() : 0)
                .price(chainPrice)
                .status(defaultIfBlank(request.getStatus(), "ACTIVE"))
                .createdBy(actorUserId)
                .build();

        chainProductDetailsRepository.save(detail);
    }

    private ProductResponse mapToResponse(Product product) {
        product = applyBranchLevelOverrides(product);
        String parentProductId = productRepository.findParentProductId(product.getProductId()).orElse(null);
        String parentProductName = null;
        if (parentProductId != null) {
            parentProductName = productRepository.findById(parentProductId)
                    .map(Product::getProductName)
                    .orElse(null);
        }

        List<String> imageUrls = new ArrayList<>(productRepository.findImageUrls(product.getProductId()));
        if (product.getFileId() != null && !product.getFileId().isBlank()) {
            productRepository.resolveImageUrlByFileId(product.getFileId()).ifPresent(url -> {
                if (!imageUrls.contains(url)) {
                    imageUrls.add(0, url);
                }
            });
        }

        String resolvedImage = product.getImageUrl();
        if ((resolvedImage == null || resolvedImage.isBlank()) && !imageUrls.isEmpty()) {
            resolvedImage = imageUrls.get(0);
        }

        List<ProductResponse.VariantSummary> variants = productRepository.findVariantIdsByParentProductId(product.getProductId())
                .stream()
                .map(productRepository::findById)
                .flatMap(Optional::stream)
            .map(this::applyBranchLevelOverrides)
                .map(v -> ProductResponse.VariantSummary.builder()
                        .productVariantId(v.getProductId())
                        .productName(v.getProductName())
                        .productSku(v.getProductSku())
                        .saltStrength(v.getSaltStrength())
                        .stockQuantity(v.getStockQuantity())
                        .minPrice(v.getMinPrice())
                        .maxPrice(v.getMaxPrice())
                        .imageUrl(v.getImageUrl())
                        .status(v.getStatus())
                        .branchPricing(branchStockPriceRepository.findByItemIdAndItemType(v.getProductId(), "PRODUCT")
                                .stream()
                                .map(p -> ProductBranchStockRequest.builder()
                                        .branchId(p.getBranchId())
                                        .stocks(p.getStocks())
                                        .price(p.getPrice())
                                        .build())
                                .collect(Collectors.toList()))
                        .build())
                .collect(Collectors.toList());

        return ProductResponse.builder()
                .productId(product.getProductId())
                .productName(product.getProductName())
                .productSku(product.getProductSku())
                .productType(product.getProductType())
                .categoryId(product.getCategoryId())
                .categoryName(product.getCategoryName())
                .brandName(product.getBrandName())
                .manufacturer(product.getManufacturer())
                .activeSalt(product.getActiveSalt())
                .saltStrength(product.getSaltStrength())
                .dosageForm(product.getDosageForm())
                .packSize(product.getPackSize())
                .description(product.getDescription())
                .fileId(product.getFileId())
                .price(product.getPrice())
                .minPrice(product.getMinPrice())
                .maxPrice(product.getMaxPrice())
                .discountPrice(product.getDiscountPrice())
                .stockQuantity(product.getStockQuantity())
                .minStockLevel(product.getMinStockLevel())
                .imageUrl(resolvedImage)
                .imageUrls(imageUrls)
                .barcode(product.getProductSku())
                .isPrescriptionRequired(product.getIsPrescriptionRequired())
                .status(product.getStatus())
                .isVariant(parentProductId != null)
                .parentProductId(parentProductId)
                .parentProductName(parentProductName)
                .variants(variants)
                .createdBy(product.getCreatedBy())
                .createdAt(product.getCreatedAt())
                .updatedAt(product.getUpdatedAt())
                .build();
    }

    private String blankToNull(String value) {
        if (value == null || value.trim().isEmpty()) {
            return null;
        }
        return value.trim();
    }

    private String defaultIfBlank(String value, String fallback) {
        String cleaned = blankToNull(value);
        return cleaned != null ? cleaned : fallback;
    }
}
