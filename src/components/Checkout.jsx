import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { CartContext, AuthContext } from '../App';
import { CreditCard, Truck, Receipt, CheckCircle, ArrowRight, ArrowLeft } from 'lucide-react';

export default function Checkout() {
  const { cart, cartTotal, cartSavings, checkout } = useContext(CartContext);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  // Form State
  const [name, setName] = useState(user?.name || '');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [isOrdered, setIsOrdered] = useState(false);
  const [orderSummary, setOrderSummary] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!address || !phone || !name) {
      alert('Please fill out all shipping details.');
      return;
    }

    // Capture summary details before checkout empties the cart
    const finalReceipt = {
      orderId: `ORD-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleDateString(),
      items: [...cart],
      total: cartTotal,
      savings: cartSavings,
      shipping: { name, address, phone },
      payment: paymentMethod === 'cod' ? 'Cash on Delivery' : paymentMethod === 'upi' ? 'UPI Transfer' : 'Credit/Debit Card'
    };

    // Execute checkout state changes
    const success = checkout();
    if (success) {
      setOrderSummary(finalReceipt);
      setIsOrdered(true);
    }
  };

  if (isOrdered && orderSummary) {
    return (
      <div className="checkout-page-wrapper">
        <div className="receipt-card">
          <div className="receipt-success-badge">
            <CheckCircle size={48} className="receipt-success-icon" />
          </div>
          <h2>Order Confirmed!</h2>
          <p className="receipt-subtitle">Your prescription medications and healthcare products are being processed.</p>
          
          <div className="receipt-details-box">
            <div className="receipt-header-row">
              <span>Order ID: <strong>{orderSummary.orderId}</strong></span>
              <span>Date: {orderSummary.date}</span>
            </div>

            <div className="receipt-items-list">
              <h4>Items Ordered</h4>
              {orderSummary.items.map((item, idx) => (
                <div key={idx} className="receipt-item-line">
                  <span>{item.name} (x{item.quantity})</span>
                  <span>₹{item.price * item.quantity}</span>
                </div>
              ))}
            </div>

            <div className="receipt-summary-totals">
              <div className="receipt-row">
                <span>Subtotal</span>
                <span>₹{orderSummary.total}</span>
              </div>
              {orderSummary.savings > 0 && (
                <div className="receipt-row savings-txt">
                  <span>MediSave Savings</span>
                  <span>-₹{orderSummary.savings}</span>
                </div>
              )}
              <div className="receipt-row total-row">
                <span>Total Paid ({orderSummary.payment})</span>
                <span>₹{orderSummary.total}</span>
              </div>
            </div>

            <div className="receipt-shipping-summary">
              <h4>Shipping Details</h4>
              <p><strong>Deliver To:</strong> {orderSummary.shipping.name}</p>
              <p><strong>Address:</strong> {orderSummary.shipping.address}</p>
              <p><strong>Contact:</strong> {orderSummary.shipping.phone}</p>
            </div>
          </div>

          <div className="receipt-actions">
            <button onClick={() => navigate('/dashboard')} className="receipt-primary-btn">
              Go to Dashboard
            </button>
            <button onClick={() => navigate('/')} className="receipt-secondary-btn">
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-page-wrapper">
      <div className="checkout-back-link">
        <button onClick={() => navigate('/')} className="back-btn">
          <ArrowLeft size={16} />
          <span>Back to Storefront</span>
        </button>
      </div>

      <h1 className="checkout-page-title">Secured Checkout</h1>

      <div className="checkout-grid-layout">
        
        {/* Left Side: Shipping & Payment Form */}
        <form onSubmit={handleSubmit} className="checkout-form-card">
          <h3>
            <Truck size={20} className="section-title-icon" />
            <span>Shipping & Delivery Details</span>
          </h3>

          <div className="form-group">
            <label>Recipient Full Name</label>
            <input
              type="text"
              placeholder="Enter full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label>Delivery Address</label>
            <textarea
              placeholder="Enter complete address, landmark, and pincode"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              rows="3"
              required
            ></textarea>
          </div>

          <div className="form-group">
            <label>Contact Phone Number</label>
            <input
              type="tel"
              placeholder="e.g. +91 9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <h3 className="payment-section-header">
            <CreditCard size={20} className="section-title-icon" />
            <span>Select Payment Method</span>
          </h3>

          <div className="payment-options-grid">
            <label className={`payment-radio-card ${paymentMethod === 'cod' ? 'selected-payment' : ''}`}>
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              <div className="payment-label-text">
                <strong>Cash on Delivery (COD)</strong>
                <span>Pay in cash/UPI upon delivery</span>
              </div>
            </label>

            <label className={`payment-radio-card ${paymentMethod === 'upi' ? 'selected-payment' : ''}`}>
              <input
                type="radio"
                name="payment"
                value="upi"
                checked={paymentMethod === 'upi'}
                onChange={() => setPaymentMethod('upi')}
              />
              <div className="payment-label-text">
                <strong>UPI Transfer</strong>
                <span>Pay instantly using PhonePe/GPay</span>
              </div>
            </label>

            <label className={`payment-radio-card ${paymentMethod === 'card' ? 'selected-payment' : ''}`}>
              <input
                type="radio"
                name="payment"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
              />
              <div className="payment-label-text">
                <strong>Credit / Debit Card</strong>
                <span>Secure payment using Razorpay gateway</span>
              </div>
            </label>
          </div>

          <button type="submit" className="place-order-submit-btn">
            <span>Place Secure Order</span>
            <ArrowRight size={16} />
          </button>
        </form>

        {/* Right Side: Cart Summary */}
        <div className="checkout-summary-card">
          <h3>
            <Receipt size={20} className="section-title-icon" />
            <span>Order Summary</span>
          </h3>

          {cart.length === 0 ? (
            <div className="summary-empty-state">
              <p>Your cart is empty. Please add items to buy.</p>
            </div>
          ) : (
            <div className="summary-items-box">
              <div className="checkout-summary-items-list">
                {cart.map(item => (
                  <div key={item.id} className="checkout-summary-item">
                    <div className="item-name-qty">
                      <span className="summary-item-title">{item.name}</span>
                      <span className="summary-item-qty">Qty: {item.quantity}</span>
                    </div>
                    <span className="summary-item-price">₹{item.price * item.quantity}</span>
                  </div>
                ))}
              </div>

              <div className="checkout-summary-calculations">
                <div className="summary-calc-row">
                  <span>Cart Subtotal</span>
                  <span>₹{cartTotal}</span>
                </div>
                {cartSavings > 0 && (
                  <div className="summary-calc-row savings-txt">
                    <span>MediSave Savings</span>
                    <span>-₹{cartSavings}</span>
                  </div>
                )}
                <div className="summary-calc-row total-row">
                  <span>Grand Total</span>
                  <span>₹{cartTotal}</span>
                </div>
              </div>

              {cartSavings > 0 && (
                <div className="checkout-congrats-banner">
                  🎉 You are saving <strong>₹{cartSavings}</strong> on generic medicines in this order!
                </div>
              )}
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
