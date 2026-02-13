package com.inventory.dto;

import java.math.BigDecimal;
import java.util.List;

public class ProductDTO {
    public Long id;
    public String name;
    public BigDecimal price;
    public List<ProductRawMaterialDTO> rawMaterials;

    public ProductDTO() {
    }

    public ProductDTO(Long id, String name, BigDecimal price, List<ProductRawMaterialDTO> rawMaterials) {
        this.id = id;
        this.name = name;
        this.price = price;
        this.rawMaterials = rawMaterials;
    }
}
