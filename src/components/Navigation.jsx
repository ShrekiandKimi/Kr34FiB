import React from 'react';
import { Link, useLocation } from 'react-router-dom';

function Navigation() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="nav">
      <ul className="nav-list">
        <li className={`nav-item ${isActive('/') ? 'nav-item--active' : ''}`}>
          <Link className="nav-link" to="/">Главная</Link>
        </li>
        <li className={`nav-item ${isActive('/news') ? 'nav-item--active' : ''}`}>
          <Link className="nav-link" to="/news">Новости</Link>
        </li>
        <li className={`nav-item ${isActive('/practices') ? 'nav-item--active' : ''}`}>
          <Link className="nav-link" to="/practices">Практики</Link>
        </li>
        <li className={`nav-item ${isActive('/goods') ? 'nav-item--active' : ''}`}>
          <Link className="nav-link" to="/goods">Товары</Link>
        </li>
        <li className={`nav-item ${isActive('/contacts') ? 'nav-item--active' : ''}`}>
          <Link className="nav-link" to="/contacts">Контакты</Link>
        </li>
      </ul>
    </nav>
  );
}

export default Navigation;