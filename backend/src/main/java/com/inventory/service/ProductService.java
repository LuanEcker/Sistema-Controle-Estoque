package com.inventory.service;

import com.inventory.dto.ProductDTO;
import com.inventory.dto.ProductRawMaterialDTO;
import com.inventory.entity.Product;
import com.inventory.entity.ProductRawMaterial;
import com.inventory.entity.RawMaterial;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@ApplicationScoped
public class ProductService {

    @Transactional
    public ProductDTO create(ProductDTO dto) {
        Product product = new Product(dto.name, dto.price);
        product.persist();
        
        if (dto.rawMaterials != null) {
            for (ProductRawMaterialDTO rmDto : dto.rawMaterials) {
                RawMaterial rawMaterial = RawMaterial.findById(rmDto.rawMaterialId);
                if (rawMaterial != null) {
                    ProductRawMaterial prm = new ProductRawMaterial(product, rawMaterial, rmDto.quantityRequired);
                    prm.persist();
                    product.rawMaterials.add(prm);
                }
            }
        }
        
        return toDTO(product);
    }

    public List<ProductDTO> findAll() {
        return Product.<Product>listAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public ProductDTO findById(Long id) {
        Product product = Product.findById(id);
        return product != null ? toDTO(product) : null;
    }

    @Transactional
    public ProductDTO update(Long id, ProductDTO dto) {
        Product product = Product.findById(id);
        if (product == null) {
            return null;
        }
        
        product.name = dto.name;
        product.price = dto.price;
        
        product.rawMaterials.forEach(prm -> prm.delete());
        product.rawMaterials.clear();
        
        if (dto.rawMaterials != null) {
            for (ProductRawMaterialDTO rmDto : dto.rawMaterials) {
                RawMaterial rawMaterial = RawMaterial.findById(rmDto.rawMaterialId);
                if (rawMaterial != null) {
                    ProductRawMaterial prm = new ProductRawMaterial(product, rawMaterial, rmDto.quantityRequired);
                    prm.persist();
                    product.rawMaterials.add(prm);
                }
            }
        }
        
        return toDTO(product);
    }

    @Transactional
    public boolean delete(Long id) {
        Product product = Product.findById(id);
        if (product != null) {
            product.delete();
            return true;
        }
        return false;
    }

    private ProductDTO toDTO(Product product) {
        List<ProductRawMaterialDTO> rawMaterialDTOs = product.rawMaterials.stream()
                .map(prm -> new ProductRawMaterialDTO(
                        prm.id,
                        product.id,
                        prm.rawMaterial.id,
                        prm.rawMaterial.name,
                        prm.quantityRequired
                ))
                .collect(Collectors.toList());
        
        return new ProductDTO(product.id, product.name, product.price, rawMaterialDTOs);
    }
}
