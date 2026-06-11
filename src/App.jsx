import React, { createContext, useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import CartDrawer from './components/CartDrawer';
import Shop from './components/Shop';
import PrescriptionScanner from './components/PrescriptionScanner';
import Comparison from './components/Comparison';
import Dashboard from './components/Dashboard';
import Auth from './components/Auth';
import Checkout from './components/Checkout';
import './App.css';

// Contexts
export const AuthContext = createContext();
export const CartContext = createContext();

export default function App() {
  // Auth State (localStorage persisted)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('med_user');
      return saved ? JSON.parse(saved) : null;
    } catch (e) {
      console.error(e);
      return null;
    }
  });
  const [token, setToken] = useState(() => {
    try {
      return localStorage.getItem('med_token') || null;
    } catch (e) {
      return null;
    }
  });

  // Cart State
  const [cart, setCart] = useState(() => {
    try {
      const saved = localStorage.getItem('med_cart');
      return saved ? JSON.parse(saved) : [];
    } catch (e) {
      console.error(e);
      return [];
    }
  });

  const [isCartOpen, setCartOpen] = useState(false);

  // Purchase History State for Analytics
  const [purchases, setPurchases] = useState(() => {
    try {
      const saved = localStorage.getItem('med_purchases');
      if (saved && saved !== 'undefined') return JSON.parse(saved);
    } catch (e) {
      console.error(e);
    }
    
    // Seed initial historical data for nice Recharts visualization on fresh load
    const initialSeed = [
      { id: 'p1', date: '2026-02-15', items: [{ name: 'Crocin', quantity: 2, price: 50, type: 'brand' }], total: 100, savings: 0 },
      { id: 'p2', date: '2026-03-10', items: [{ name: 'Atorvastatin Generic', quantity: 3, price: 45, type: 'generic' }], total: 135, savings: 315 },
      { id: 'p3', date: '2026-04-05', items: [{ name: 'Augmentin 625 Duo', quantity: 1, price: 240, type: 'brand' }], total: 240, savings: 0 },
      { id: 'p4', date: '2026-05-20', items: [{ name: 'Ranitidine Generic', quantity: 4, price: 25, type: 'generic' }], total: 100, savings: 260 },
      { id: 'p5', date: '2026-06-01', items: [{ name: 'Fexofenadine Generic', quantity: 2, price: 35, type: 'generic' }], total: 70, savings: 150 }
    ];
    try {
      localStorage.setItem('med_purchases', JSON.stringify(initialSeed));
    } catch (e) {}
    return initialSeed;
  });

  // Sync state to local storage
  useEffect(() => {
    if (user) {
      localStorage.setItem('med_user', JSON.stringify(user));
      localStorage.setItem('med_token', token);
    } else {
      localStorage.removeItem('med_user');
      localStorage.removeItem('med_token');
    }
  }, [user, token]);

  useEffect(() => {
    localStorage.setItem('med_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('med_purchases', JSON.stringify(purchases));
  }, [purchases]);

  // Auth Operations
  const login = (email, password) => {
    // Mock JWT Auth simulation
    const mockToken = `mock-jwt-header.${btoa(JSON.stringify({ email, exp: Date.now() + 86400000 }))}.mock-signature`;
    const mockUser = {
      email,
      name: email.split('@')[0].toUpperCase(),
      profileImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    };
    setUser(mockUser);
    setToken(mockToken);
    return true;
  };

  const register = (email, name, password) => {
    const mockToken = `mock-jwt-header.${btoa(JSON.stringify({ email, exp: Date.now() + 86400000 }))}.mock-signature`;
    const mockUser = {
      email,
      name: name || email.split('@')[0].toUpperCase(),
      profileImg: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200'
    };
    setUser(mockUser);
    setToken(mockToken);
    return true;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    setCart([]);
  };

  // Cart Operations
  const addToCart = (medicine, quantity = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === medicine.id);
      if (existing) {
        return prev.map(item => 
          item.id === medicine.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { ...medicine, quantity }];
    });
    setCartOpen(true);
  };

  const removeFromCart = (itemId) => {
    setCart(prev => prev.filter(item => item.id !== itemId));
  };

  const updateQuantity = (itemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(itemId);
      return;
    }
    setCart(prev => prev.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    ));
  };

  const swapItemToGeneric = (brandId, genericMed) => {
    setCart(prev => {
      const brandItem = prev.find(item => item.id === brandId);
      if (!brandItem) return prev;
      
      const newQuantity = brandItem.quantity;
      const filtered = prev.filter(item => item.id !== brandId);
      
      const existingGen = filtered.find(item => item.id === genericMed.id);
      if (existingGen) {
        return filtered.map(item => 
          item.id === genericMed.id ? { ...item, quantity: item.quantity + newQuantity } : item
        );
      }
      return [...filtered, { ...genericMed, quantity: newQuantity }];
    });
  };

  const checkout = () => {
    if (cart.length === 0) return false;
    
    // Calculate final metrics for the checkout log
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Calculate total savings in this specific cart
    // Brand vs Generic comparisons
    const savings = cart.reduce((sum, item) => {
      if (item.type === 'generic') {
        // Find corresponding brand price (if any, e.g. generic Paracetamol is ₹18, brand Crocin is ₹50 -> savings is ₹32 per unit)
        // Note: For simplicity, we mapped these directly in data/medicines
        // Let's lookup brand price in our dataset
        // If the generic has a brand equivalent:
        const brandEqId = item.brandEquivalent;
        if (brandEqId) {
          // find brand equivalent item in our complete list
          // We can import medicines dataset or lookup
          // Let's assume we find it. For now let's use a standard mapping.
          // Brand equivalents are listed in the medicine dataset. We'll implement lookup inside our total savings
        }
      }
      return sum;
    }, 0);

    // Dynamic savings lookup from data
    const calculateCartSavings = () => {
      let totalSavings = 0;
      // We will look up each generic item's brand price in our medicines data
      // For simplicity, we can load medicines and calculate
      return totalSavings; // Will implement inside component checkout
    };

    const newPurchase = {
      id: `p-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      items: cart.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price,
        type: item.type
      })),
      total,
      savings: calculateSavingsAmount()
    };

    setPurchases(prev => [newPurchase, ...prev]);
    setCart([]);
    return true;
  };

  const calculateSavingsAmount = () => {
    let savings = 0;
    cart.forEach(item => {
      if (item.type === 'generic' && item.brandEquivalent) {
        // Look up brand price
        // (Crocin: 50, Paracetamol: 18 -> diff: 32)
        // (Atorvastatin gen: 45, Lipitor: 150 -> diff: 105)
        // (Amoxicillin gen: 80, Augmentin: 240 -> diff: 160)
        // (Ranitidine gen: 25, Zantac: 90 -> diff: 65)
        // (Albuterol gen: 60, Ventolin: 180 -> diff: 120)
        // (Fexofenadine gen: 35, Allegra: 110 -> diff: 75)
        // (Amoxicillin gen: 22, Amoxil: 80 -> diff: 58)
        // (Metformin gen: 18, Glucophage: 70 -> diff: 52)
        const brandPrices = {
          'm1': 50, 'm2': 150, 'm3': 240, 'm4': 90, 'm5': 180, 'm6': 110, 'm7': 80, 'm8': 70
        };
        const brandPrice = brandPrices[item.brandEquivalent] || 0;
        if (brandPrice > item.price) {
          savings += (brandPrice - item.price) * item.quantity;
        }
      }
    });
    return savings;
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const cartSavings = calculateSavingsAmount();

  return (
    <AuthContext.Provider value={{ user, token, login, register, logout }}>
      <CartContext.Provider value={{ 
        cart, 
        addToCart, 
        removeFromCart, 
        updateQuantity, 
        swapItemToGeneric, 
        checkout, 
        cartTotal, 
        cartSavings,
        isCartOpen,
        setCartOpen
      }}>
        <Router>
          <div className="app-container">
            <Navbar />
            <CartDrawer />
            <main className="app-main">
              <Routes>
                <Route path="/" element={<Shop />} />
                <Route path="/scanner" element={user ? <PrescriptionScanner /> : <Navigate to="/auth" />} />
                <Route path="/compare" element={<Comparison />} />
                <Route path="/dashboard" element={user ? <Dashboard purchases={purchases} /> : <Navigate to="/auth" />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/checkout" element={user ? <Checkout /> : <Navigate to="/auth" />} />
              </Routes>
            </main>
            <footer className="app-footer">
              <p>&copy; 2026 MediSmart Portal. Built with React & Tesseract.js. Bio-Equivalent Generic Alternative Simulator.</p>
            </footer>
          </div>
        </Router>
      </CartContext.Provider>
    </AuthContext.Provider>
  );
}
