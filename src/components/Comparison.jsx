import React, { useState, useContext, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { CartContext } from '../App';
import { medicines } from '../data/medicines';
import { ArrowLeftRight, Check, AlertCircle, ShoppingCart, Percent, Heart, ShieldCheck, ChevronRight } from 'lucide-react';

export default function Comparison() {
  const { addToCart } = useContext(CartContext);
  const location = useLocation();

  // Find all brand medicines to list in the selector dropdown
  const brandMedicines = medicines.filter(m => m.type === 'brand');

  const [selectedBrandId, setSelectedBrandId] = useState(brandMedicines[0].id);
  const [selectedBrand, setSelectedBrand] = useState(brandMedicines[0]);
  const [selectedGeneric, setSelectedGeneric] = useState(
    medicines.find(m => m.id === brandMedicines[0].genericEquivalent)
  );

  // Sync brand and generic states when selected ID changes
  useEffect(() => {
    const brand = medicines.find(m => m.id === selectedBrandId);
    if (brand) {
      setSelectedBrand(brand);
      const generic = medicines.find(m => m.id === brand.genericEquivalent);
      setSelectedGeneric(generic);
    }
  }, [selectedBrandId]);

  // Handle navigation redirect state (if user clicks "Compare" on shop card)
  useEffect(() => {
    if (location.state && location.state.searchMed) {
      const queryName = location.state.searchMed.toLowerCase();
      // Find matching brand in list
      const matchedBrand = brandMedicines.find(m => 
        m.name.toLowerCase().includes(queryName) || 
        queryName.includes(m.name.toLowerCase().split(' ')[0])
      );
      if (matchedBrand) {
        setSelectedBrandId(matchedBrand.id);
      }
    }
  }, [location.state]);

  const priceSavings = selectedBrand.price - selectedGeneric.price;
  const percentageSavings = Math.round((priceSavings / selectedBrand.price) * 100);

  return (
    <div className="compare-page-container">
      <div className="compare-header">
        <div className="header-badge">
          <ArrowLeftRight size={14} />
          <span>Equivalence Checker</span>
        </div>
        <h1>Medicine Comparison Portal</h1>
        <p className="compare-subtitle">
          Select a brand-name medicine below to compare its active chemical ingredients, manufacturers, pricing structures, and potential savings with its FDA/CDSCO bio-equivalent generic alternative.
        </p>
      </div>

      {/* Select Medicine Form */}
      <div className="compare-selector-card">
        <label htmlFor="brand-selector">Choose a Brand-Name Medicine to Compare:</label>
        <div className="selector-wrapper">
          <select
            id="brand-selector"
            value={selectedBrandId}
            onChange={(e) => setSelectedBrandId(e.target.value)}
            className="brand-select-dropdown"
          >
            {brandMedicines.map(med => (
              <option key={med.id} value={med.id}>
                {med.name} (Active Ingredient: {med.activeIngredient})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Comparison Grid */}
      <div className="comparison-grid-layout">
        
        {/* Main Side-by-Side Comparison Table */}
        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="feature-col">Feature Comparison</th>
                <th className="brand-header-col">
                  <span className="th-badge brand-tag">Brand</span>
                  <h3>{selectedBrand.name}</h3>
                  <span className="th-manufacturer">{selectedBrand.manufacturer}</span>
                </th>
                <th className="generic-header-col">
                  <span className="th-badge generic-tag">Bio-Equivalent Generic</span>
                  <h3>{selectedGeneric.name}</h3>
                  <span className="th-manufacturer">{selectedGeneric.manufacturer}</span>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="row-label">Price per pack</td>
                <td className="price-val text-brand">₹{selectedBrand.price}</td>
                <td className="price-val text-generic">
                  ₹{selectedGeneric.price}
                  <span className="cheaper-indicator">({percentageSavings}% cheaper)</span>
                </td>
              </tr>
              <tr>
                <td className="row-label">Active Ingredient</td>
                <td>
                  <strong className="ingredient-txt">{selectedBrand.activeIngredient}</strong>
                </td>
                <td>
                  <strong className="ingredient-txt green-txt">
                    {selectedGeneric.activeIngredient} (Identical)
                  </strong>
                </td>
              </tr>
              <tr>
                <td className="row-label">Dosage & Bio-Equivalence</td>
                <td>Reference Standard Formulation</td>
                <td>
                  <div className="equivalence-status-badge">
                    <ShieldCheck size={14} className="badge-check-icon" />
                    <span>Bio-Equivalent Certified</span>
                  </div>
                </td>
              </tr>
              <tr>
                <td className="row-label">Primary Uses</td>
                <td>{selectedBrand.uses}</td>
                <td>{selectedGeneric.uses} (Identical drug absorption profile)</td>
              </tr>
              <tr>
                <td className="row-label">Clinical Rating</td>
                <td>⭐️ {selectedBrand.rating} / 5</td>
                <td>⭐️ {selectedGeneric.rating} / 5</td>
              </tr>
              <tr>
                <td className="row-label">Description</td>
                <td className="desc-cell">{selectedBrand.description}</td>
                <td className="desc-cell">{selectedGeneric.description}</td>
              </tr>
              <tr>
                <td className="row-label">Actions</td>
                <td>
                  <button 
                    onClick={() => addToCart(selectedBrand)} 
                    className="compare-add-btn add-brand-btn"
                  >
                    <ShoppingCart size={14} />
                    <span>Buy Brand</span>
                  </button>
                </td>
                <td>
                  <button 
                    onClick={() => addToCart(selectedGeneric)} 
                    className="compare-add-btn add-generic-btn"
                  >
                    <ShoppingCart size={14} />
                    <span>Buy Generic & Save</span>
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* Side Panel: Savings Metrics & Clinical Details */}
        <div className="comparison-side-panels">
          
          {/* Savings Meter Card */}
          <div className="savings-meter-card">
            <div className="card-percent-circle">
              <Percent size={28} />
              <h2>{percentageSavings}%</h2>
            </div>
            <h3>Total Cost Reduced</h3>
            <p>
              By choosing the generic alternative, you reduce your expenditure on this medicine by <strong>₹{priceSavings}</strong>.
            </p>
            <div className="bar-visualizer">
              <div className="bar-track">
                <div className="bar-fill" style={{ width: `${percentageSavings}%` }} />
              </div>
            </div>
          </div>

          {/* Education Bio-Equivalence Card */}
          <div className="edu-equivalence-card">
            <div className="edu-card-header">
              <ShieldCheck size={20} className="shield-icon" />
              <h4>Understanding Bio-Equivalence</h4>
            </div>
            <p>
              According to the World Health Organization (WHO), generic formulations are identical to brand-name counterparts in:
            </p>
            <ul className="edu-bullets">
              <li>
                <ChevronRight size={14} className="bullet-arrow" />
                <span><strong>Active Ingredient:</strong> Same active molecules.</span>
              </li>
              <li>
                <ChevronRight size={14} className="bullet-arrow" />
                <span><strong>Strength & Dosage:</strong> Identical concentrations.</span>
              </li>
              <li>
                <ChevronRight size={14} className="bullet-arrow" />
                <span><strong>Performance & Safety:</strong> Undergoes strict quality audits.</span>
              </li>
            </ul>
            <div className="edu-bottom-note">
              💡 Pharmeasy supports generic medicine distribution to increase healthcare affordability.
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
