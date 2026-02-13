package com.inventory.service;

import com.inventory.dto.ProductionReportDTO;
import com.inventory.dto.ProductionSuggestionDTO;
import com.inventory.entity.Product;
import com.inventory.entity.ProductRawMaterial;
import com.inventory.entity.RawMaterial;
import jakarta.enterprise.context.ApplicationScoped;
import java.math.BigDecimal;
import java.util.*;
import java.util.stream.Collectors;

@ApplicationScoped
public class ProductionService {

    public ProductionReportDTO calculateProductionSuggestions() {
        List<Product> products = Product.<Product>listAll();
        
        products.sort((p1, p2) -> p2.price.compareTo(p1.price));
        
        Map<Long, BigDecimal> availableStock = new HashMap<>();
        List<RawMaterial> rawMaterials = RawMaterial.listAll();
        for (RawMaterial rm : rawMaterials) {
            availableStock.put(rm.id, rm.quantityInStock);
        }
        
        List<ProductionSuggestionDTO> suggestions = new ArrayList<>();
        BigDecimal totalValue = BigDecimal.ZERO;
        
        for (Product product : products) {
            if (product.rawMaterials.isEmpty()) {
                continue;
            }
            
            int maxQuantity = calculateMaxProductionQuantity(product, availableStock);
            
            if (maxQuantity > 0) {
                for (ProductRawMaterial prm : product.rawMaterials) {
                    BigDecimal required = prm.quantityRequired.multiply(new BigDecimal(maxQuantity));
                    BigDecimal current = availableStock.get(prm.rawMaterial.id);
                    availableStock.put(prm.rawMaterial.id, current.subtract(required));
                }
                
                BigDecimal productTotal = product.price.multiply(new BigDecimal(maxQuantity));
                totalValue = totalValue.add(productTotal);
                
                suggestions.add(new ProductionSuggestionDTO(
                        product.id,
                        product.name,
                        maxQuantity,
                        product.price,
                        productTotal
                ));
            }
        }
        
        return new ProductionReportDTO(suggestions, totalValue);
    }
    
    private int calculateMaxProductionQuantity(Product product, Map<Long, BigDecimal> availableStock) {
        int maxQuantity = Integer.MAX_VALUE;
        
        for (ProductRawMaterial prm : product.rawMaterials) {
            BigDecimal available = availableStock.get(prm.rawMaterial.id);
            if (available == null || available.compareTo(BigDecimal.ZERO) <= 0) {
                return 0;
            }
            
            int possibleQuantity = available.divide(prm.quantityRequired, 0, BigDecimal.ROUND_DOWN).intValue();
            maxQuantity = Math.min(maxQuantity, possibleQuantity);
        }
        
        return maxQuantity == Integer.MAX_VALUE ? 0 : maxQuantity;
    }
}
