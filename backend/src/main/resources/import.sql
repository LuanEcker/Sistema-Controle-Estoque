-- Sample data for testing

-- Raw Materials
INSERT INTO raw_materials (id, name, quantity_in_stock) VALUES 
(1, 'Steel', 1000.00),
(2, 'Aluminum', 500.00),
(3, 'Plastic', 750.00),
(4, 'Rubber', 300.00),
(5, 'Glass', 200.00);

-- Products
INSERT INTO products (id, name, price) VALUES 
(1, 'Car Door', 450.00),
(2, 'Window Frame', 250.00),
(3, 'Tire', 180.00),
(4, 'Dashboard', 320.00),
(5, 'Bumper', 290.00);

-- Product Raw Materials associations
INSERT INTO product_raw_materials (id, product_id, raw_material_id, quantity_required) VALUES 
(1, 1, 1, 50.00),
(2, 1, 3, 10.00),
(3, 2, 2, 30.00),
(4, 2, 5, 5.00),
(5, 3, 4, 20.00),
(6, 3, 1, 5.00),
(7, 4, 3, 40.00),
(8, 4, 2, 15.00),
(9, 5, 3, 35.00),
(10, 5, 1, 10.00);

-- Reset sequences
SELECT setval('raw_materials_id_seq', (SELECT MAX(id) FROM raw_materials));
SELECT setval('products_id_seq', (SELECT MAX(id) FROM products));
SELECT setval('product_raw_materials_id_seq', (SELECT MAX(id) FROM product_raw_materials));
