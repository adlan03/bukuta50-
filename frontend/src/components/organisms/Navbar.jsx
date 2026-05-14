import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  BookOpen, ShoppingCart, User as UserIcon,
  LogOut, LayoutDashboard, Menu, X, RefreshCw
} from 'lucide-react';
import { AuthContext } from '../../context/AuthContext';
import { CartContext } from '../../context/CartContext';
import SearchBar from '../molecules/SearchBar';
import Button from '../atoms/Button';
import './Navbar.css';

const Navbar = () => {
  const { user, logout, switchRole } = useContext(AuthContext);
  const { cart } = useContext(CartContext);
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleSearch = (query) => {
    if (query) {
      navigate(`/?search=${encodeURIComponent(query)}`);
    } else {
      navigate('/');
    }
  };

  const getDashboardLink = () => {
    if (!user) return '/';
    if (user.role === 'admin') return '/admin/dashboard';
    if (user.active_role === 'seller') return '/seller/dashboard';
    return '/buyer/dashboard';
  };

  return (
    <header className="navbar-header">
      <nav className="navbar">
        <div className="navbar-inner container">
          {/* Brand */}
          <Link to="/" className="navbar-brand">
            <div className="navbar-brand-icon">
              <BookOpen size={22} color="#fff" />
            </div>
            <span className="navbar-brand-text">Bukuta</span>
          </Link>

          {/* Search Bar (center) */}
          <div className="navbar-search">
            <SearchBar onSearch={handleSearch} />
          </div>

        {/* Desktop Actions */}
          <div className="navbar-actions">
            {user ? (
              <>
                <Link to="/cart" className="navbar-icon-btn" aria-label="Keranjang">
                  <ShoppingCart size={20} color="rgba(255,255,255,0.9)" />
                  {cart.length > 0 && (
                    <span className="navbar-badge">{cart.length > 9 ? '9+' : cart.length}</span>
                  )}
                </Link>

                <Link to={getDashboardLink()} className="navbar-icon-btn" aria-label="Dashboard">
                  <LayoutDashboard size={20} color="rgba(255,255,255,0.9)" />
                </Link>

                <div className="navbar-dropdown">
                  <button className="navbar-user-btn" aria-label="Menu Pengguna">
                    <img
                      src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=1877F2&color=fff&bold=true`}
                      alt="Avatar"
                      className="navbar-avatar"
                    />
                  </button>
                  <div className="navbar-dropdown-menu">
                    <div className="navbar-dropdown-header">
                      <img
                        src={user.avatar || `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=1877F2&color=fff&bold=true`}
                        alt="Avatar"
                        className="navbar-dropdown-avatar"
                      />
                      <div>
                        <p className="navbar-dropdown-name">{user.name}</p>
                        <p className="navbar-dropdown-email">{user.email}</p>
                      </div>
                    </div>
                    <hr className="navbar-dropdown-divider" />
                    <Link to="/profile" className="navbar-dropdown-item">
                      <UserIcon size={16} />
                      <span>Profil Saya</span>
                    </Link>
                    <Link to={getDashboardLink()} className="navbar-dropdown-item">
                      <LayoutDashboard size={16} />
                      <span>Dashboard</span>
                    </Link>
                    
                    {user.role === 'seller' && (
                      <button 
                        onClick={async () => {
                          const newRole = user.active_role === 'seller' ? 'buyer' : 'seller';
                          try {
                            await switchRole(newRole);
                            navigate(`/${newRole}/dashboard`);
                          } catch (err) {
                            alert('Gagal beralih akun');
                          }
                        }} 
                        className="navbar-dropdown-item"
                        style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none', cursor: 'pointer' }}
                      >
                        <RefreshCw size={16} />
                        <span>{user.active_role === 'seller' ? 'Beralih ke Pembeli' : 'Beralih ke Penjual'}</span>
                      </button>
                    )}
                    <hr className="navbar-dropdown-divider" />
                    <button onClick={handleLogout} className="navbar-dropdown-item danger">
                      <LogOut size={16} />
                      <span>Keluar</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="navbar-auth">
                <Link to="/login">
                  <Button variant="light" size="sm">Masuk</Button>
                </Link>
                <Link to="/register">
                  <Button variant="secondary" size="sm">Daftar</Button>
                </Link>
              </div>
            )}

            {/* Mobile menu toggle */}
            <button
              className="navbar-mobile-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label="Toggle Menu"
            >
              {mobileOpen ? <X size={22} color="#fff" /> : <Menu size={22} color="#fff" />}
            </button>
          </div>
        </div>

        {/* Mobile Search */}
        {mobileOpen && (
          <div className="navbar-mobile-search container">
            <SearchBar onSearch={(q) => { handleSearch(q); setMobileOpen(false); }} />
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
