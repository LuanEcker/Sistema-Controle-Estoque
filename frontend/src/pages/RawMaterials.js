import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchRawMaterials,
  createRawMaterial,
  updateRawMaterial,
  deleteRawMaterial,
} from '../store/rawMaterialSlice';

const RawMaterials = () => {
  const dispatch = useDispatch();
  const { items: rawMaterials, loading, error } = useSelector((state) => state.rawMaterials);

  const [showForm, setShowForm] = useState(false);
  const [editingMaterial, setEditingMaterial] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    quantityInStock: '',
  });

  useEffect(() => {
    dispatch(fetchRawMaterials());
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const materialData = {
      name: formData.name,
      quantityInStock: parseFloat(formData.quantityInStock),
    };

    if (editingMaterial) {
      await dispatch(updateRawMaterial({ id: editingMaterial.id, data: materialData }));
    } else {
      await dispatch(createRawMaterial(materialData));
    }

    resetForm();
  };

  const handleEdit = (material) => {
    setEditingMaterial(material);
    setFormData({
      name: material.name,
      quantityInStock: material.quantityInStock,
    });
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this raw material?')) {
      await dispatch(deleteRawMaterial(id));
    }
  };

  const resetForm = () => {
    setFormData({ name: '', quantityInStock: '' });
    setEditingMaterial(null);
    setShowForm(false);
  };

  if (loading && rawMaterials.length === 0) {
    return <div className="container"><div className="loading">Loading...</div></div>;
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 className="card-title" style={{ marginBottom: 0 }}>Raw Materials</h1>
          <button
            className="btn btn-primary"
            onClick={() => setShowForm(!showForm)}
          >
            {showForm ? 'Cancel' : 'New Material'}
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
              <label className="form-label">Quantity in Stock</label>
              <input
                type="number"
                name="quantityInStock"
                className="form-input"
                value={formData.quantityInStock}
                onChange={handleInputChange}
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="btn-group">
              <button type="submit" className="btn btn-success">
                {editingMaterial ? 'Update' : 'Create'}
              </button>
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
            </div>
          </form>
        )}

        {rawMaterials.length === 0 ? (
          <div className="empty-state">No raw materials found. Create your first material!</div>
        ) : (
          <div className="table-responsive">
            <table className="table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Quantity in Stock</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {rawMaterials.map((material) => (
                  <tr key={material.id}>
                    <td>{material.id}</td>
                    <td>{material.name}</td>
                    <td>
                      <span className={material.quantityInStock > 0 ? 'badge badge-success' : 'badge badge-danger'}>
                        {material.quantityInStock.toFixed(2)}
                      </span>
                    </td>
                    <td>
                      <div className="btn-group">
                        <button
                          className="btn btn-primary"
                          onClick={() => handleEdit(material)}
                          style={{ padding: '0.5rem 1rem' }}
                        >
                          Edit
                        </button>
                        <button
                          className="btn btn-danger"
                          onClick={() => handleDelete(material.id)}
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

export default RawMaterials;
