package com.inventory.resource;

import com.inventory.dto.RawMaterialDTO;
import com.inventory.service.RawMaterialService;
import jakarta.inject.Inject;
import jakarta.ws.rs.*;
import jakarta.ws.rs.core.MediaType;
import jakarta.ws.rs.core.Response;
import org.eclipse.microprofile.openapi.annotations.tags.Tag;

import java.util.List;

@Path("/api/raw-materials")
@Produces(MediaType.APPLICATION_JSON)
@Consumes(MediaType.APPLICATION_JSON)
@Tag(name = "Raw Materials", description = "Raw material management operations")
public class RawMaterialResource {

    @Inject
    RawMaterialService rawMaterialService;

    @POST
    public Response create(RawMaterialDTO dto) {
        RawMaterialDTO created = rawMaterialService.create(dto);
        return Response.status(Response.Status.CREATED).entity(created).build();
    }

    @GET
    public List<RawMaterialDTO> getAll() {
        return rawMaterialService.findAll();
    }

    @GET
    @Path("/{id}")
    public Response getById(@PathParam("id") Long id) {
        RawMaterialDTO rawMaterial = rawMaterialService.findById(id);
        if (rawMaterial == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(rawMaterial).build();
    }

    @PUT
    @Path("/{id}")
    public Response update(@PathParam("id") Long id, RawMaterialDTO dto) {
        RawMaterialDTO updated = rawMaterialService.update(id, dto);
        if (updated == null) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.ok(updated).build();
    }

    @DELETE
    @Path("/{id}")
    public Response delete(@PathParam("id") Long id) {
        boolean deleted = rawMaterialService.delete(id);
        if (!deleted) {
            return Response.status(Response.Status.NOT_FOUND).build();
        }
        return Response.noContent().build();
    }
}
