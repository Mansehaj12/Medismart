import React, { useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext, AuthContext } from '../App';
import { ShoppingCart, Trash2, ArrowLeftRight, Check, ArrowRight, X } from 'lucide-react';
import { medicines } from '../data/medicines';

export default function CartDrawer() {
  const { 
    cart, 
    removeFromCart, 
    updateQuantity, 
    swapItemToGeneric, 
    cartTotal, 
    cartSavings, 
    isCartOpen, 
    setCartOpen 
  } = useContext(CartContext);
  
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleCheckout = () => {
    setCartOpen(false);
    if (!user) {
      navigate('/auth');
      return;
    }
    navigate('/checkout');
  };

  return (
    <>
      {/* Overlay Backdrop */}
      <div 
        className={`cart-drawer-overlay ${isCartOpen ? 'open' : ''}`} 
        onClick={() => setCartOpen(false)}
      />

      {/* Drawer Panel */}
      <div className={`cart-drawer-panel ${isCartOpen ? 'open' : ''}`}>
        <div className="cart-panel-header">
          <div className="cart-header-title">
            <ShoppingCart size={22} />
            <h2>Shopping Cart</h2>
          </div>
          <button className="cart-drawer-close-btn" onClick={() => setCartOpen(false)}>
            <X size={20} />
          </button>
        </div>

        {cart.length === 0 ? (
          <div className="empty-cart-box-drawer">
            <ShoppingCart size={48} className="empty-cart-icon" />
            <p>Your shopping cart is empty.</p>
            <p className="cart-tip">Search medicines and add them to start comparing and saving.</p>
          </div>
        ) : (
          <div className="cart-items-container-drawer">
            <div className="cart-items-scroll-drawer">
              {cart.map(item => {
                const hasGenAlternative = item.type === 'brand' && item.genericEquivalent;
                const genericEq = hasGenAlternative ? medicines.find(m => m.id === item.genericEquivalent) : null;

                return (
                  <div key={item.id} className="cart-item-row">
                    <div className="cart-item-details">
                      <div className="cart-item-meta">
                        <span className={`item-type-tag ${item.type}`}>{item.type}</span>
                        <span className="item-price-unit">₹{item.price} each</span>
                      </div>
                      <h4 className="cart-item-name">{item.name}</h4>
                      
                      {hasGenAlternative && (
                        <button 
                          onClick={() => swapItemToGeneric(item.id, genericEq)}
                          className="cart-item-swap-link"
                        >
                          <ArrowLeftRight size={12} />
                          <span>Switch to generic & save ₹{(item.price - genericEq.price) * item.quantity}</span>
                        </button>
                      )}
                    </div>

                    <div className="cart-item-controls">
                      <div className="quantity-adjuster">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                      </div>
                      <button onClick={() => removeFromCart(item.id)} className="cart-item-delete-btn">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Cart Summary Calculations */}
            <div className="cart-summary-box">
              <div className="summary-row">
                <span>Subtotal</span>
                <span>₹{cartTotal}</span>
              </div>
              {cartSavings > 0 && (
                <div className="summary-row savings-summary">
                  <span>MediSave Savings</span>
                  <span>-₹{cartSavings}</span>
                </div>
              )}
              <div className="summary-row total-row">
                <span>Total Amount</span>
                <span>₹{cartTotal}</span>
              </div>

              {cartSavings > 0 && (
                <div className="savings-congrats-card">
                  💡 Smart Choice! You are saving <strong>₹{cartSavings}</strong> on generic bio-equivalent medicines.
                </div>
              )}

              <button onClick={handleCheckout} className="cart-checkout-btn">
                <span>Checkout Now</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
