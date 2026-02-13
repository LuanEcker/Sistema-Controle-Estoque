import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar = () => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <nav className="navbar">
      <div className="navbar-content">
        <Link to="/" className="navbar-brand">
          Production Inventory
        </Link>
        <ul className="navbar-nav">
          <li>
            <Link to="/" className={isActive('/')}>
              Home
            </Link>
          </li>
          <li>
            <Link to="/products" className={isActive('/products')}>
              Products
            </Link>
          </li>
          <li>
            <Link to="/raw-materials" className={isActive('/raw-materials')}>
              Raw Materials
            </Link>
          </li>
          <li>
            <Link to="/production" className={isActive('/production')}>
              Production
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
