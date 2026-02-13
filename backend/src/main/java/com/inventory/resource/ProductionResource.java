package com.inventory.resource;

import com.inventory.dto.ProductionReportDTO;
import com.inventory.service.ProductionService;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import org.eclipse.microprofile.openapi.annotations.tags.Tag;

@Path("/api/production")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Tag(name = "Production", description = "Production suggestions operations")
public class ProductionResource {

    @Inject
    ProductionService productionService;

    @GET
    @Path("/suggestions")
    public ProductionReportDTO getProductionSuggestions() {
        return productionService.calculateProductionSuggestions();
    }
}
