package com.inventory.resource;

import io.quarkus.test.junit.QuarkusTest;
import io.restassured.http.ContentType;
import org.junit.jupiter.api.Test;

import static io.restassured.RestAssured.given;
import static org.hamcrest.CoreMatchers.*;

@QuarkusTest
public class ProductResourceTest {

    @Test
    public void testGetAllProducts() {
        given()
            .when().get("/api/products")
            .then()
            .statusCode(200)
            .contentType(ContentType.JSON);
    }

    @Test
    public void testCreateProduct() {
        String requestBody = "{\"name\":\"Test Product\",\"price\":100.50,\"rawMaterials\":[]}";
        
        given()
            .contentType(ContentType.JSON)
            .body(requestBody)
            .when().post("/api/products")
            .then()
            .statusCode(201)
            .body("name", equalTo("Test Product"))
            .body("price", equalTo(100.50f));
    }

    @Test
    public void testGetProductById() {
        String requestBody = "{\"name\":\"Test Product 2\",\"price\":200.00,\"rawMaterials\":[]}";
        
        Integer id = given()
            .contentType(ContentType.JSON)
            .body(requestBody)
            .when().post("/api/products")
            .then()
            .statusCode(201)
            .extract().path("id");

        given()
            .when().get("/api/products/" + id)
            .then()
            .statusCode(200)
            .body("name", equalTo("Test Product 2"));
    }

    @Test
    public void testUpdateProduct() {
        String createBody = "{\"name\":\"Original Name\",\"price\":100.00,\"rawMaterials\":[]}";
        
        Integer id = given()
            .contentType(ContentType.JSON)
            .body(createBody)
            .when().post("/api/products")
            .then()
            .statusCode(201)
            .extract().path("id");

        String updateBody = "{\"name\":\"Updated Name\",\"price\":150.00,\"rawMaterials\":[]}";
        
        given()
            .contentType(ContentType.JSON)
            .body(updateBody)
            .when().put("/api/products/" + id)
            .then()
            .statusCode(200)
            .body("name", equalTo("Updated Name"))
            .body("price", equalTo(150.00f));
    }

    @Test
    public void testDeleteProduct() {
        String requestBody = "{\"name\":\"To Delete\",\"price\":50.00,\"rawMaterials\":[]}";
        
        Integer id = given()
            .contentType(ContentType.JSON)
            .body(requestBody)
            .when().post("/api/products")
            .then()
            .statusCode(201)
            .extract().path("id");

        given()
            .when().delete("/api/products/" + id)
            .then()
            .statusCode(204);

        given()
            .when().get("/api/products/" + id)
            .then()
            .statusCode(404);
    }
}
