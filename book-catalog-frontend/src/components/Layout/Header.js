import React from 'react';
import { useAuth } from '../../context/AuthContext';
import './Layout.css';

const Header = () => {
  const { user, logout, isAdmin } = useAuth();

  const handleLogout = async () => {
    await logout();
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo-section">
            <h1 className="logo">📚 BookCatalog</h1>
            <span className="tagline">Kelola Koleksi Buku Anda</span>
          </div>

          <div className="user-section">
            <div className="user-info">
              <span className="user-name">Halo, {user?.name}</span>
              <span className={`user-role ${user?.role}`}>
                {user?.role === 'admin' ? '👑 Admin' : '👤 User'}
              </span>
            </div>
            <button
              onClick={handleLogout}
              className="logout-btn"
            >
              🚪 Logout
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
