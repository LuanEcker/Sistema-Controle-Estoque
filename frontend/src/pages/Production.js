import React, { useEffect, useState } from 'react';
import { productionApi } from '../services/api';

const Production = () => {
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadSuggestions();
  }, []);

  const loadSuggestions = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await productionApi.getSuggestions();
      setReport(response.data);
    } catch (err) {
      setError(err.message || 'Failed to load production suggestions');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading production suggestions...</div>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
          <h1 className="card-title" style={{ marginBottom: 0 }}>Production Suggestions</h1>
          <button className="btn btn-primary" onClick={loadSuggestions}>
            Refresh
          </button>
        </div>

        {error && <div className="alert alert-error">{error}</div>}

        {report && (
          <>
            <div className="stat-card" style={{ marginBottom: '2rem' }}>
              <h3>${report.totalValue ? report.totalValue.toFixed(2) : '0.00'}</h3>
              <p>Total Production Value</p>
            </div>

            {!report.suggestions || report.suggestions.length === 0 ? (
              <div className="empty-state">
                No production suggestions available. Check if you have products with raw materials and sufficient stock.
              </div>
            ) : (
              <div className="table-responsive">
                <table className="table">
                  <thead>
                    <tr>
                      <th>Product ID</th>
                      <th>Product Name</th>
                      <th>Quantity</th>
                      <th>Unit Price</th>
                      <th>Total Value</th>
                    </tr>
                  </thead>
                  <tbody>
                    {report.suggestions.map((suggestion, index) => (
                      <tr key={index}>
                        <td>{suggestion.productId}</td>
                        <td>{suggestion.productName}</td>
                        <td>
                          <span className="badge badge-success">
                            {suggestion.quantity} units
                          </span>
                        </td>
                        <td>${suggestion.unitPrice.toFixed(2)}</td>
                        <td>
                          <strong>${suggestion.totalValue.toFixed(2)}</strong>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            <div className="alert alert-success" style={{ marginTop: '1.5rem' }}>
              <strong>Note:</strong> Products are prioritized by highest value. The system calculates the maximum quantity that can be produced based on available raw materials.
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Production;
