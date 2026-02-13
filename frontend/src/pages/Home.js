import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="container">
      <div className="card">
        <h1 className="card-title">Welcome to Production Inventory System</h1>
        <p style={{ marginBottom: '2rem', color: '#666' }}>
          Manage your products, raw materials, and production planning in one place.
        </p>
        
        <div className="stats-grid">
          <div className="stat-card">
            <h3>Products</h3>
            <p>Manage your product catalog</p>
            <Link to="/products" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Products
            </Link>
          </div>
          
          <div className="stat-card">
            <h3>Raw Materials</h3>
            <p>Control inventory stock</p>
            <Link to="/raw-materials" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Materials
            </Link>
          </div>
          
          <div className="stat-card">
            <h3>Production</h3>
            <p>Check production suggestions</p>
            <Link to="/production" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              View Suggestions
            </Link>
          </div>
        </div>
      </div>
      
      <div className="card">
        <h2 className="card-title">Features</h2>
        <ul style={{ paddingLeft: '1.5rem', lineHeight: '2' }}>
          <li>Complete CRUD operations for products and raw materials</li>
          <li>Associate raw materials with products</li>
          <li>Calculate production suggestions based on available stock</li>
          <li>Prioritize high-value products in production planning</li>
          <li>Real-time inventory tracking</li>
        </ul>
      </div>
    </div>
  );
};

export default Home;
