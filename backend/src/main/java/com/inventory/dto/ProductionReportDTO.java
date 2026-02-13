package com.inventory.dto;

import java.math.BigDecimal;
import java.util.List;

public class ProductionReportDTO {
    public List<ProductionSuggestionDTO> suggestions;
    public BigDecimal totalValue;

    public ProductionReportDTO() {
    }

    public ProductionReportDTO(List<ProductionSuggestionDTO> suggestions, BigDecimal totalValue) {
        this.suggestions = suggestions;
        this.totalValue = totalValue;
    }
}
