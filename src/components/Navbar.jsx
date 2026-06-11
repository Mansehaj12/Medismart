import React, { useContext } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { AuthContext, CartContext } from '../App';
import { Pill, ScanLine, ArrowLeftRight, LayoutDashboard, ShoppingCart, LogOut, LogIn, MapPin, Tag, User } from 'lucide-react';

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart, setCartOpen } = useContext(CartContext);
  const location = useLocation();
  const navigate = useNavigate();

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const isActive = (path) => location.pathname === path ? 'active-sub-link' : '';

  return (
    <header className="navbar-header">
      {/* Top Row: Brand, Location, Auth & Cart */}
      <div className="navbar-top-row">
        <div className="navbar-top-left">
          <Link to="/" className="navbar-brand">
            <Pill className="brand-icon" />
            <span>Medi<span className="brand-highlight">Smart</span></span>
          </Link>
          
          <div className="location-express-badge">
            <MapPin size={14} className="location-pin-icon" />
            <span>Express delivery to <strong>400001 Mumbai</strong></span>
          </div>
        </div>

        <div className="navbar-top-right">
          <div className="navbar-actions">
            {user ? (
              <div className="user-profile-menu">
                <Link to="/dashboard" className="user-info-btn">
                  <img src={user.profileImg} alt={user.name} className="navbar-avatar" />
                  <span className="navbar-username">Hello, {user.name}</span>
                </Link>
                
                {/* Hover Dropdown Menu */}
                <div className="profile-hover-dropdown">
                  <div className="dropdown-left-col">
                    <div className="dropdown-user-card">
                      <div className="dropdown-avatar-circle">M</div>
                      <div className="dropdown-user-details">
                        <h4>{user.name === 'USER' ? 'Mansehaj Preet Singh' : user.name}</h4>
                        <p className="user-detail-phone">7888655097</p>
                        <p className="user-detail-email">{user.email || 'sehajpreetsingh480@gmail.com'}</p>
                      </div>
                      <button className="edit-profile-btn" onClick={() => alert('Profile edit is a mock action')}>EDIT</button>
                    </div>
                    
                    <div className="dropdown-plus-banner" onClick={() => alert('MediSmart Plus features: Free home delivery & 60% generic substitutions!')}>
                      <div className="plus-banner-content">
                        <div className="plus-title-row">
                          <span className="plus-symbol">+</span>
                          <span className="plus-brand">Plus</span>
                        </div>
                        <p className="plus-text">Save 6% on medicines, 20% on lab tests & enjoy FREE delivery.</p>
                      </div>
                      <span className="banner-arrow">&gt;</span>
                    </div>

                    <div className="dropdown-wallet-banner" onClick={() => alert('Wallet details: Pre-funded balance.')}>
                      <div className="wallet-banner-content">
                        <span className="wallet-icon">💳</span>
                        <span>Wallet Balance <strong>₹75.00</strong></span>
                      </div>
                      <span className="banner-arrow">&gt;</span>
                    </div>
                  </div>

                  <div className="dropdown-right-col">
                    <h3>Your Account</h3>
                    <ul className="dropdown-account-links">
                      <li><Link to="/dashboard">My Orders</Link></li>
                      <li><a href="#/" onClick={() => alert('Mock: Save For Later')}>Save For Later</a></li>
                      <li><a href="#/" onClick={() => alert('Mock: My Refills')}>My Refills</a></li>
                      <li><a href="#/" onClick={() => alert('Mock: Medical Records')}>Medical Records</a></li>
                      <li><Link to="/dashboard">My Profile</Link></li>
                      <li><a href="#/" onClick={() => alert('Mock: Wallet details')}>Wallet</a></li>
                      <li className="logout-li">
                        <button onClick={() => { logout(); navigate('/'); }}>Logout</button>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            ) : (
              <Link to="/auth" className="login-link-btn">
                <User size={16} />
                <span>Hello, Log in</span>
              </Link>
            )}

            <button onClick={() => alert('Special Offer Code: MEDISMART30 - Use this code during checkout to save an additional 30%!')} className="offers-badge-btn">
              <Tag size={16} />
              <span>Offers</span>
            </button>

            <Link to="#" onClick={(e) => { e.preventDefault(); setCartOpen(true); }} className="cart-badge-container">
              <div className="cart-icon-wrapper">
                <ShoppingCart size={18} />
                <span>Cart</span>
                {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Sub-Navigation Row: Medicine categories and sub-services */}
      <div className="navbar-sub-row">
        <div className="navbar-sub-container">
          <nav className="navbar-sub-links">
            <Link to="/" className={`sub-nav-link ${isActive('/')}`}>
              <span>Medicine</span>
            </Link>
            <Link to="/compare" className={`sub-nav-link ${isActive('/compare')}`}>
              <span>Compare Generic</span>
            </Link>
            <Link to="/scanner" className={`sub-nav-link ${isActive('/scanner')}`}>
              <span>AI Scanner (OCR)</span>
            </Link>
            <Link to="/dashboard" className={`sub-nav-link ${isActive('/dashboard')}`}>
              <span>Dashboard & Analytics</span>
            </Link>
            <a href="#/compare" onClick={() => alert('Doctor Consult is a mock service link')} className="sub-nav-link mock-nav-link">
              <span>Doctor Consult</span>
            </a>
            <a href="#/scanner" onClick={() => alert('Lab Tests is a mock service link')} className="sub-nav-link mock-nav-link">
              <span>Lab Tests</span>
            </a>
            <a href="#/" onClick={() => alert('MediSmart Plus features: Free home delivery & 60% generic substitutions!')} className="sub-nav-link mock-nav-link plus-tag">
              <span>PLUS Membership</span>
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
