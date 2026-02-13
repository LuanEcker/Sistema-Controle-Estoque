package com.inventory.service;

import com.inventory.dto.RawMaterialDTO;
import com.inventory.entity.RawMaterial;
import jakarta.enterprise.context.ApplicationScoped;
import jakarta.transaction.Transactional;
import java.util.List;
import java.util.stream.Collectors;

@ApplicationScoped
public class RawMaterialService {

    @Transactional
    public RawMaterialDTO create(RawMaterialDTO dto) {
        RawMaterial rawMaterial = new RawMaterial(dto.name, dto.quantityInStock);
        rawMaterial.persist();
        return toDTO(rawMaterial);
    }

    public List<RawMaterialDTO> findAll() {
        return RawMaterial.<RawMaterial>listAll().stream()
                .map(this::toDTO)
                .collect(Collectors.toList());
    }

    public RawMaterialDTO findById(Long id) {
        RawMaterial rawMaterial = RawMaterial.findById(id);
        return rawMaterial != null ? toDTO(rawMaterial) : null;
    }

    @Transactional
    public RawMaterialDTO update(Long id, RawMaterialDTO dto) {
        RawMaterial rawMaterial = RawMaterial.findById(id);
        if (rawMaterial == null) {
            return null;
        }
        
        rawMaterial.name = dto.name;
        rawMaterial.quantityInStock = dto.quantityInStock;
        
        return toDTO(rawMaterial);
    }

    @Transactional
    public boolean delete(Long id) {
        RawMaterial rawMaterial = RawMaterial.findById(id);
        if (rawMaterial != null) {
            rawMaterial.delete();
            return true;
        }
        return false;
    }

    private RawMaterialDTO toDTO(RawMaterial rawMaterial) {
        return new RawMaterialDTO(rawMaterial.id, rawMaterial.name, rawMaterial.quantityInStock);
    }
}
