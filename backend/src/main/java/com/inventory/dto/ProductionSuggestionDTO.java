package com.inventory.dto;

import java.math.BigDecimal;

public class ProductionSuggestionDTO {
    public Long productId;
    public String productName;
    public Integer quantity;
    public BigDecimal unitPrice;
    public BigDecimal totalValue;

    public ProductionSuggestionDTO() {
    }

    public ProductionSuggestionDTO(Long productId, String productName, Integer quantity, BigDecimal unitPrice, BigDecimal totalValue) {
        this.productId = productId;
        this.productName = productName;
        this.quantity = quantity;
        this.unitPrice = unitPrice;
        this.totalValue = totalValue;
    }
}
