package com.inventory.dto;

import java.math.BigDecimal;

public class ProductRawMaterialDTO {
    public Long id;
    public Long productId;
    public Long rawMaterialId;
    public String rawMaterialName;
    public BigDecimal quantityRequired;

    public ProductRawMaterialDTO() {
    }

    public ProductRawMaterialDTO(Long id, Long productId, Long rawMaterialId, String rawMaterialName, BigDecimal quantityRequired) {
        this.id = id;
        this.productId = productId;
        this.rawMaterialId = rawMaterialId;
        this.rawMaterialName = rawMaterialName;
        this.quantityRequired = quantityRequired;
    }
}
