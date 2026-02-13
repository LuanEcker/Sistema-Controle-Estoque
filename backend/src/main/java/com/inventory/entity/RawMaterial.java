package com.inventory.entity;

import io.quarkus.hibernate.orm.panache.PanacheEntityBase;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "raw_materials")
public class RawMaterial extends PanacheEntityBase {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    public Long id;

    @Column(nullable = false, length = 200)
    public String name;

    @Column(nullable = false, precision = 10, scale = 2)
    public BigDecimal quantityInStock;

    @OneToMany(mappedBy = "rawMaterial", cascade = CascadeType.ALL, orphanRemoval = true)
    public List<ProductRawMaterial> products = new ArrayList<>();

    public RawMaterial() {
    }

    public RawMaterial(String name, BigDecimal quantityInStock) {
        this.name = name;
        this.quantityInStock = quantityInStock;
    }
}
