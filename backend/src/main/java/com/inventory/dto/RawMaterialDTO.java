package com.inventory.dto;

import java.math.BigDecimal;

public class RawMaterialDTO {
    public Long id;
    public String name;
    public BigDecimal quantityInStock;

    public RawMaterialDTO() {
    }

    public RawMaterialDTO(Long id, String name, BigDecimal quantityInStock) {
        this.id = id;
        this.name = name;
        this.quantityInStock = quantityInStock;
    }
}
