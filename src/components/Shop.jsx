import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext, AuthContext } from '../App';
import { medicines, searchMedicines, getGenericForBrand } from '../data/medicines';
import { Search, ShoppingCart, Trash2, ArrowLeftRight, Check, AlertTriangle, ArrowRight, TrendingDown, ScanLine } from 'lucide-react';

export default function Shop() {
  const { cart, addToCart, removeFromCart, updateQuantity, swapItemToGeneric, checkout, cartTotal, cartSavings } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
  const [checkoutSuccess, setCheckoutSuccess] = useState(false);

  const filteredMedicines = searchMedicines(searchQuery).filter(m => 
    activeCategory === 'All' || m.category === activeCategory
  );

  const categories = ['All', 'Analgesics', 'Antibiotics', 'Cardiology', 'Gastrointestinal', 'Pulmonology', 'Allergies', 'Endocrinology'];

  // Check if any brand medicines are in the cart that can be swapped
  const brandItemsInCart = cart.filter(item => item.type === 'brand' && item.genericEquivalent);
  
  // Find generic alternatives for brand items in cart
  const swappableItems = brandItemsInCart.map(brandItem => {
    const genericMed = medicines.find(m => m.id === brandItem.genericEquivalent);
    const savingsPerUnit = brandItem.price - genericMed.price;
    const totalSavings = savingsPerUnit * brandItem.quantity;
    return { brandItem, genericMed, totalSavings };
  });

  const handleCheckout = () => {
    if (!user) {
      navigate('/auth');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div className="shop-page-container">
      {/* Dynamic Med-Swap Savings Banner at top */}
      {swappableItems.length > 0 && (
        <div className="med-swap-alert-banner">
          <div className="banner-content-wrapper">
            <AlertTriangle className="banner-alert-icon" size={24} />
            <div className="banner-text">
              <h4>MediSave Engine Alert</h4>
              <p>
                You can save <span className="highlight-savings">₹{swappableItems.reduce((sum, item) => sum + item.totalSavings, 0)}</span> by switching brand medicines in your cart to generic alternatives.
              </p>
            </div>
          </div>
          <button 
            onClick={() => {
              swappableItems.forEach(item => {
                swapItemToGeneric(item.brandItem.id, item.genericMed);
              });
            }} 
            className="banner-swap-btn"
          >
            <ArrowLeftRight size={16} />
            <span>Swap All & Save</span>
          </button>
        </div>
      )}

      {/* Main Content: Product Search, Category Tabs, and Cards */}
      <div className="shop-main-content">
          <div className="search-section">
            <div className="search-section-header">
              <h1 className="shop-title">What are you looking for?</h1>
              <div onClick={() => navigate('/scanner')} className="upload-prescription-text-link">
                <ScanLine size={16} className="prescription-icon" />
                <span>Order with prescription. <strong className="upload-highlight">UPLOAD NOW &gt;</strong></span>
              </div>
            </div>
            
            <div className="search-bar-wrapper">
              <Search className="search-bar-icon" />
              <input
                type="text"
                placeholder="Search for medicines, active ingredients, or categories (e.g. Crocin, Metformin)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <button className="search-bar-submit-btn">Search</button>
            </div>
          </div>

          {/* Category Tabs */}
          <div className="category-tabs-scroll">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`category-tab ${activeCategory === cat ? 'active-tab' : ''}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="product-cards-grid">
            {filteredMedicines.map(med => {
              const hasGeneric = med.type === 'brand' && med.genericEquivalent;
              const genericEq = hasGeneric ? medicines.find(m => m.id === med.genericEquivalent) : null;
              const priceDiff = hasGeneric ? med.price - genericEq.price : null;

              return (
                <div key={med.id} className={`product-card ${med.type === 'generic' ? 'generic-card-style' : ''}`}>
                  <div className="card-badge-row">
                    <span className={`type-badge ${med.type}`}>
                      {med.type === 'brand' ? 'Brand Name' : 'Bio-Equivalent Generic'}
                    </span>
                    <span className="card-category">{med.category}</span>
                  </div>

                  <h3 className="card-medicine-name">{med.name}</h3>
                  <p className="card-manufacturer">by {med.manufacturer}</p>
                  
                  <div className="card-ingredient-box">
                    <strong>Active Ingredient:</strong> {med.activeIngredient}
                  </div>

                  <p className="card-uses-text">
                    <strong>Uses:</strong> {med.uses}
                  </p>

                  <div className="card-pricing-row">
                    <div className="card-price-box">
                      <span className="price-label">Price</span>
                      <span className="price-value">₹{med.price}</span>
                    </div>

                    {hasGeneric && (
                      <div className="savings-badge-box">
                        <TrendingDown size={14} className="savings-icon" />
                        <span>Save ₹{priceDiff}</span>
                      </div>
                    )}
                  </div>

                  {/* Dynamic comparison suggestion card inside the product card */}
                  {hasGeneric && (
                    <div className="brand-generic-offer-box">
                      <p>
                        Switch to <strong>{genericEq.name}</strong> for just <strong>₹{genericEq.price}</strong>
                      </p>
                      <button 
                        onClick={() => addToCart(genericEq)} 
                        className="quick-add-generic-btn"
                        title="Add Generic Equivalent to Cart"
                      >
                        Add Generic instead
                      </button>
                    </div>
                  )}

                  <div className="card-action-row">
                    <button 
                      onClick={() => {
                        navigate('/compare', { state: { searchMed: med.name } });
                      }} 
                      className="card-secondary-btn"
                    >
                      <ArrowLeftRight size={14} />
                      <span>Compare</span>
                    </button>
                    
                    <button 
                      onClick={() => addToCart(med)} 
                      className="card-primary-btn"
                    >
                      <ShoppingCart size={14} />
                      <span>Add to Cart</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          {filteredMedicines.length === 0 && (
            <div className="empty-results-box">
              <p>No medicines found matching "{searchQuery}"</p>
              <button onClick={() => setSearchQuery('')} className="reset-search-btn">Reset Search</button>
            </div>
          )}
        </div>
    </div>
  );
}
