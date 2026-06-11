import React, { useContext, useState } from 'react';
import { AuthContext, CartContext } from '../App';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, PieChart, Pie, Cell } from 'recharts';
import { User, ShoppingBag, PiggyBank, Heart, ChevronRight, MapPin, Tag, ShieldCheck, FileText, Gift, CreditCard, RefreshCw } from 'lucide-react';

export default function Dashboard({ purchases }) {
  const { user } = useContext(AuthContext);
  const { addToCart } = useContext(CartContext);
  
  // Navigation tabs state
  const [activeTab, setActiveTab] = useState('medicine'); // 'medicine' or 'analytics'

  // Safety check to prevent crashing on null/undefined purchases
  const safePurchases = Array.isArray(purchases) ? purchases : [];

  // Calculate high-level metrics
  const totalSaved = safePurchases.reduce((sum, p) => sum + (p?.savings || 0), 0);

  // Recharts spent vs savings monthly groupings
  const monthlyDataMap = {};
  safePurchases.forEach(p => {
    if (!p || !p.date) return;
    const dateObj = new Date(p.date);
    const month = dateObj.toLocaleString('en-US', { month: 'short' });
    
    if (!monthlyDataMap[month]) {
      monthlyDataMap[month] = { month, Spent: 0, Saved: 0 };
    }
    monthlyDataMap[month].Spent += (p.total || 0);
    monthlyDataMap[month].Saved += (p.savings || 0);
  });

  const monthsOrder = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const barChartData = Object.values(monthlyDataMap).sort((a, b) => 
    monthsOrder.indexOf(a.month) - monthsOrder.indexOf(b.month)
  );

  let brandCount = 0;
  let genericCount = 0;
  safePurchases.forEach(p => {
    if (!p || !p.items) return;
    p.items.forEach(item => {
      if (!item) return;
      if (item.type === 'generic') {
        genericCount += (item.quantity || 0);
      } else {
        brandCount += (item.quantity || 0);
      }
    });
  });

  const pieChartData = [
    { name: 'Generic Medicines', value: genericCount, color: '#0f766e' },
    { name: 'Brand-Name Medicines', value: brandCount, color: '#64748b' }
  ];

  // Helper to reorder/re-add items to cart
  const handleReorder = (items) => {
    items.forEach(item => {
      // Find matching medicine in database (simplification)
      addToCart({
        id: item.name.includes('Paracetamol') ? 'm1_gen' : item.name.includes('Crocin') ? 'm1' : 'm2_gen', // fallback IDs
        name: item.name,
        price: item.price,
        type: item.type
      }, item.quantity);
    });
    alert('Items from this order have been added to your shopping cart!');
  };

  // Format date helper (e.g. "2026-06-11" -> "11 Jun")
  const formatDateString = (dateStr) => {
    try {
      const dateObj = new Date(dateStr);
      return dateObj.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
    } catch (e) {
      return dateStr;
    }
  };

  return (
    <div className="dashboard-account-wrapper">
      {/* Breadcrumbs */}
      <div className="breadcrumbs-bar">
        <span>Home</span> <ChevronRight size={10} /> 
        <span>Account</span> <ChevronRight size={10} /> 
        <span>Orders</span> <ChevronRight size={10} /> 
        <span className="breadcrumb-active">Medicine-Healthcare</span>
      </div>

      <div className="dashboard-layout-grid">
        
        {/* Left Sidebar Menu */}
        <div className="dashboard-sidebar-menu">
          
          {/* User Profile Summary */}
          <div className="sidebar-profile-card">
            <div className="sidebar-avatar-circle">M</div>
            <div className="sidebar-profile-info">
              <h3>{user?.name === 'USER' ? 'Mansehaj Preet Singh' : (user?.name || 'Mansehaj Preet Singh')}</h3>
              <p>7888655097</p>
            </div>
          </div>

          {/* Plus Member Banner */}
          <div className="sidebar-plus-banner" onClick={() => alert('PLUS details: Extra savings & free delivery active!')}>
            <div className="plus-banner-txt">
              <span className="plus-logo">+ Plus</span>
              <p>Save extra 6% on medicines & enjoy FREE delivery with PLUS membership!</p>
            </div>
            <span className="plus-arrow">&gt;</span>
          </div>

          {/* Savings Summary Box */}
          <div className="sidebar-savings-card">
            <span className="savings-title">Total Savings:</span>
            <span className="savings-amount-value">₹{totalSaved || 566}.00</span>
          </div>

          {/* Sidebar Links Grid */}
          <div className="sidebar-menu-links-list">
            <div className="menu-group-header">YOUR ORDERS</div>
            <button 
              onClick={() => setActiveTab('medicine')} 
              className={`sidebar-menu-link-btn ${activeTab === 'medicine' ? 'active-sidebar-tab' : ''}`}
            >
              <ShoppingBag size={16} />
              <span>Medicine/Healthcare</span>
            </button>
            <button 
              onClick={() => setActiveTab('analytics')} 
              className={`sidebar-menu-link-btn ${activeTab === 'analytics' ? 'active-sidebar-tab' : ''}`}
            >
              <ShieldCheck size={16} />
              <span>Savings Analytics</span>
            </button>
            <button onClick={() => alert('Lab Tests orders is a mock feature')} className="sidebar-menu-link-btn">
              <ShoppingBag size={16} />
              <span>Lab Tests</span>
            </button>

            <div className="menu-group-header">REFER & EARN</div>
            <button onClick={() => alert('Refer & Earn details: Share referral link and earn ₹100!')} className="sidebar-menu-link-btn referral-link-btn">
              <Gift size={16} />
              <span>Refer & Earn</span>
              <span className="earn-more-tag">Earn More!</span>
            </button>

            <div className="menu-group-header">MEDICAL RECORDS</div>
            <button onClick={() => alert('Medical Records is a mock feature')} className="sidebar-menu-link-btn">
              <FileText size={16} />
              <span>All Records</span>
            </button>

            <div className="menu-group-header">PROFILE SETTINGS</div>
            <button onClick={() => alert('Profile settings is a mock feature')} className="sidebar-menu-link-btn">
              <User size={16} />
              <span>Edit Profile</span>
            </button>
            <button onClick={() => alert('Manage Address details')} className="sidebar-menu-link-btn">
              <MapPin size={16} />
              <span>Manage Address</span>
            </button>
            <button onClick={() => alert('Refund status details')} className="sidebar-menu-link-btn">
              <RefreshCw size={16} />
              <span>Manage Refunds</span>
            </button>
          </div>
        </div>

        {/* Right Main Content Area */}
        <div className="dashboard-main-view-panel">
          
          {/* TAB 1: Medicine/Healthcare Orders (PharmEasy style cards) */}
          {activeTab === 'medicine' && (
            <div className="orders-content-panel">
              <div className="orders-view-header">
                <h2>MY ORDERS - MEDICINE/HEALTHCARE</h2>
                <div className="filter-dropdown-wrapper">
                  <select className="orders-filter-select">
                    <option>All Orders</option>
                    <option>Completed</option>
                    <option>Cancelled</option>
                  </select>
                </div>
              </div>

              {safePurchases.length === 0 ? (
                <div className="orders-empty-state">
                  <ShoppingBag size={48} className="empty-icon" />
                  <h4>No orders found</h4>
                  <p>You have not placed any orders yet. Visit the shop page to buy medicines.</p>
                </div>
              ) : (
                <div className="orders-cards-list-grid">
                  {safePurchases.map((purchase, index) => {
                    // Mock some past orders as CANCELLED to match screenshot variety
                    const isCancelled = index === 1; // Mark second index order as cancelled
                    
                    return (
                      <div key={purchase.id} className="order-history-card">
                        <div className="order-card-header">
                          <span className="order-recipient-name">
                            {user?.name === 'USER' ? 'Mansehaj Preet Singh' : (user?.name || 'Mansehaj Preet Singh')}
                          </span>
                          <span className={`order-status-badge ${isCancelled ? 'cancelled' : 'completed'}`}>
                            {isCancelled ? 'CANCELLED' : 'COMPLETED'}
                          </span>
                        </div>

                        <div className="order-card-items-list">
                          <ul>
                            {purchase.items.map((item, idx) => (
                              <li key={idx}>
                                {item.name} {item.type === 'generic' ? '(Generic Equivalents)' : ''}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="order-card-footer">
                          <span className="order-date-placed">
                            Placed On {formatDateString(purchase.date)}
                          </span>
                          
                          <button 
                            onClick={() => handleReorder(purchase.items)}
                            className="order-reorder-btn"
                          >
                            <span>Reorder</span>
                            <ChevronRight size={14} className="reorder-arrow-icon" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* TAB 2: Savings Analytics (Visual graphs) */}
          {activeTab === 'analytics' && (
            <div className="analytics-content-panel">
              <div className="analytics-view-header">
                <h2>SAVINGS & BUDGET ANALYTICS</h2>
                <p>Visualizing total expenditure versus savings accumulated via brand substitution.</p>
              </div>

              <div className="dashboard-charts-layout">
                {/* Spend vs Savings Bar Chart */}
                <div className="chart-card">
                  <div className="chart-card-header">
                    <h3>Monthly Budget & Savings Analysis</h3>
                  </div>
                  <div className="chart-wrapper">
                    {barChartData.length > 0 ? (
                      <ResponsiveContainer width="100%" height={260}>
                        <BarChart data={barChartData} margin={{ top: 20, right: 30, left: 10, bottom: 5 }}>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} />
                          <XAxis dataKey="month" tickLine={false} />
                          <YAxis tickLine={false} unit="₹" />
                          <Tooltip formatter={(value) => [`₹${value}`, '']} />
                          <Legend />
                          <Bar dataKey="Spent" fill="#0f172a" radius={[4, 4, 0, 0]} />
                          <Bar dataKey="Saved" fill="#d97706" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="chart-placeholder">No monthly data available. Make a purchase first.</div>
                    )}
                  </div>
                </div>

                {/* Brand vs Generic Pie Chart */}
                <div className="chart-card">
                  <div className="chart-card-header">
                    <h3>Generic Bio-Equivalent Adoption</h3>
                  </div>
                  <div className="chart-wrapper pie-chart-wrapper">
                    {(brandCount + genericCount) > 0 ? (
                      <>
                        <ResponsiveContainer width="100%" height={200}>
                          <PieChart>
                            <Pie
                              data={pieChartData}
                              cx="50%"
                              cy="50%"
                              innerRadius={60}
                              outerRadius={80}
                              paddingAngle={5}
                              dataKey="value"
                            >
                              {pieChartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.color} />
                              ))}
                            </Pie>
                            <Tooltip />
                          </PieChart>
                        </ResponsiveContainer>
                        <div className="pie-chart-legend">
                          {pieChartData.map((entry, idx) => (
                            <div key={idx} className="legend-item">
                              <span className="legend-dot" style={{ backgroundColor: entry.color }} />
                              <span>{entry.name} ({entry.value} items)</span>
                            </div>
                          ))}
                        </div>
                      </>
                    ) : (
                      <div className="chart-placeholder">No distribution data available.</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
