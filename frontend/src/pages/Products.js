import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchProducts,
  createProduct,
  updateProduct,
  deleteProduct,
} from '../store/productSlice';
import { fetchRawMaterials } from '../store/rawMaterialSlice';

const Products = () => {
  const dispatch = useDispatch();
  const { items: products, loading, error } = useSelector((state) => state.products);
  const { items: rawMaterials } = useSelector((state) => state.rawMaterials);

  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    rawMaterials: [],
  });

  useEffect(() => {
    dispatch(fetchProducts());
    dispatch(fetchRawMaterials());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAddRawMaterial = () => {
    setFormData({
      ...formData,
      rawMaterials: [
        ...formData.rawMaterials,
        { rawMaterialId: '', quantityRequired: '' },
      ],
    });
  };

  const handleRawMaterialChange = (index, field, value) => {
    const updated = [...formData.rawMaterials];
    updated[index][field] = field === 'rawMaterialId' ? parseInt(value) : value;
    setFormData({ ...formData, rawMaterials: updated });
  };

  const handleRemoveRawMaterial = (index) => {
    const updated = formData.rawMaterials.filter((_, i) => i !== index);
    setFormData({ ...formData, rawMaterials: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const productData = {
      name: formData.name,
      price: parseFloat(formData.price),
      rawMaterials: formData.rawMaterials
        .filter(rm => rm.rawMaterialId && rm.quantityRequired)
        .map(rm => ({
          rawMaterialId: rm.rawMaterialId,
          quantityRequired: parseFloat(rm.quantityRequired),
        })),
    };

    if (editingProduct) {
      await dispatch(updateProduct({ id: editingProduct.id, data: productData }));
    } else {
      await dispatch(createProduct(productData));
    }

    resetForm();
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setFormData({
      name: product.name,
      price: product.price,
      rawMaterials: product.rawMaterials.map(rm => ({
        rawMaterialId: rm.rawMaterialId,
        quantityRequired: rm.quantityRequired,
      })),
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      await dispatch(deleteProduct(id));
    }
  };

  const resetForm = () => {
    setFormData({ name: '', price: '', rawMaterials: [] });
    setEditingProduct(null);
    setShowForm(false);
  };

  if (loading && products.length === 0) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 className="card-title" style={{ marginBottom: 0 }}>Products</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'New Product'}
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {showForm && (
          <form onSubmit={handleSubmit} style={{ marginBottom: '2rem' }}>
            <div className="form-group">
              <label className="form-label">Name</label>
              <input
                type="text"
                name="name"
                className="form-input"
                value={formData.name}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Price</label>
              <input
                type="number"
                name="price"
                className="form-input"
                value={formData.price}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Raw Materials</label>
              {formData.rawMaterials.map((rm, index) => (
                <div key={index} style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
                  <select
                    className="form-input"
                    style={{ flex: '1', minWidth: '200px' }}
                    value={rm.rawMaterialId}
                    onChange={(e) =>
                      handleRawMaterialChange(index, 'rawMaterialId', e.target.value)
                    }
                    required
                  >
                    <option value="">Select material</option>
                    {rawMaterials.map((material) => (
                      <option key={material.id} value={material.id}>
                        {material.name}
                      </option>
                    ))}
                  </select>
                  <input
                    type="number"
                    className="form-input"
                    style={{ flex: '0.5', minWidth: '120px' }}
                    placeholder="Quantity"
                    value={rm.quantityRequired}
                    onChange={(e) =>
                      handleRawMaterialChange(index, 'quantityRequired', e.target.value)
                    }
                    step="0.01"
                    min="0"
                    required
                  />
                  <button
                    type="button"
                    className="btn btn-danger"
                    onClick={() => handleRemoveRawMaterial(index)}
                  >
                    Remove
                  </button>
                </div>
              ))}
              <button
                type="button"
                className="btn btn-secondary"
                onClick={handleAddRawMaterial}
                style={{ marginTop: '0.5rem' }}
              >
                Add Raw Material
              </button>
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-success">
                {editingProduct ? 'Update' : 'Create'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {products.length === 0 ? (
          <div className="empty-state">No products found. Create your first product!</div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Price</th>
                  <th>Raw Materials</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product.id}>
                    <td>{product.id}</td>
                    <td>{product.name}</td>
                    <td>${product.price.toFixed(2)}</td>
                    <td>
                      {product.rawMaterials && product.rawMaterials.length > 0 ? (
                        <div>
                          {product.rawMaterials.map((rm, idx) => (
                            <span key={idx} className="badge badge-primary" style={{ marginRight: '0.5rem', marginBottom: '0.25rem', display: 'inline-block' }}>
                              {rm.rawMaterialName}: {rm.quantityRequired}
                            </span>
                          ))}
                        </div>
                      ) : (
                        <span style={{ color: '#999' }}>None</span>
                      )}
                    </td>
                    <td>
                      <div className="btn-group">
                        <button
                          className="btn btn-primary"
                          onClick={() => handleEdit(product)}
                          style={{ padding: '0.5rem 1rem' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDelete(product.id)}
                          style={{ padding: '0.5rem 1rem' }}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default Products;
