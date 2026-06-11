import React, { useState, useContext, useRef } from 'react';
import Tesseract from 'tesseract.js';
import { CartContext } from '../App';
import { medicines } from '../data/medicines';
import { ScanLine, Upload, Image as ImageIcon, FileText, Check, AlertCircle, ShoppingCart, Loader2, Sparkles, CheckSquare, Square } from 'lucide-react';

export default function PrescriptionScanner() {
  const { addToCart } = useContext(CartContext);
  const [image, setImage] = useState(null);
  const [previewUrl, setPreviewUrl] = useState('');
  const [progress, setProgress] = useState(0);
  const [statusText, setStatusText] = useState('');
  const [loading, setLoading] = useState(false);
  const [extractedText, setExtractedText] = useState('');
  const [detectedMedicines, setDetectedMedicines] = useState([]);
  const [selectedItems, setSelectedItems] = useState({}); // {medId: boolean}
  const fileInputRef = useRef(null);

  // Sample prescription for easy testing without needing an image file
  const loadSamplePrescription = () => {
    setImage(null);
    setPreviewUrl('');
    setLoading(true);
    setProgress(0);
    setStatusText('Simulating prescription scan...');
    setExtractedText('');
    setDetectedMedicines([]);

    const intervals = [
      { text: 'Initializing OCR Engine...', prog: 0.2 },
      { text: 'Reading image data structure...', prog: 0.4 },
      { text: 'Analyzing text blocks (Binarization)...', prog: 0.6 },
      { text: 'Extracting vocabulary and symbols...', prog: 0.8 },
      { text: 'Scan Complete!', prog: 1.0 }
    ];

    intervals.forEach((step, idx) => {
      setTimeout(() => {
        setProgress(step.prog * 100);
        setStatusText(step.text);
        if (idx === intervals.length - 1) {
          const sampleText = `
            METROPOLIS HEALTH CLINIC
            Dr. Sarah Connor, MD (Internal Medicine)
            Reg No: MC-990812
            
            Patient Name: Bruce Wayne            Date: 2026-06-11
            
            Rx:
            1. Crocin Pain Relief 500mg ------ 1 Tab BD x 3 Days
            2. Lipitor 10mg tablet ---------- 1 Tab OD x 1 Month
            3. Ventolin Inhaler ------------- 2 Puffs PRN
            
            Take medicines with warm water after meals.
            [Signature]
          `;
          setExtractedText(sampleText);
          parsePrescriptionText(sampleText);
          setLoading(false);
        }
      }, (idx + 1) * 800);
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImage(file);
    setPreviewUrl(URL.createObjectURL(file));
    setExtractedText('');
    setDetectedMedicines([]);
    setSelectedItems({});
  };

  const runOCR = () => {
    if (!image) return;

    setLoading(true);
    setProgress(0);
    setStatusText('Initializing Tesseract...');
    setExtractedText('');
    setDetectedMedicines([]);

    Tesseract.recognize(
      image,
      'eng',
      {
        logger: (m) => {
          if (m.status === 'recognizing text') {
            setProgress(Math.round(m.progress * 100));
            setStatusText(`Extracting text: ${Math.round(m.progress * 100)}%`);
          } else {
            setStatusText(m.status);
          }
        },
      }
    )
      .then(({ data: { text } }) => {
        setExtractedText(text);
        parsePrescriptionText(text);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setStatusText('Error reading image. Please try again.');
        setLoading(false);
      });
  };

  const parsePrescriptionText = (text) => {
    const textLower = text.toLowerCase();
    const detected = [];

    // Search brand name medicines first
    medicines.forEach((med) => {
      // Create a pattern matching the name. E.g. "crocin" in the text
      const medNamePattern = med.name.split(' ')[0].toLowerCase();
      
      if (textLower.includes(medNamePattern)) {
        // Prevent duplicate equivalents (i.e. if we detect both brand and generic, just suggest them nicely)
        if (!detected.some(item => item.id === med.id || item.brandEquivalent === med.id || item.genericEquivalent === med.id)) {
          // If it's a brand medicine, suggest the generic bio-equivalent instead!
          if (med.type === 'brand') {
            const genericMed = medicines.find(m => m.id === med.genericEquivalent);
            detected.push({
              brandMed: med,
              genericMed: genericMed,
              id: med.id,
              name: med.name,
              price: med.price,
              activeIngredient: med.activeIngredient,
              suggestGeneric: true
            });
          } else {
            detected.push({
              brandMed: null,
              genericMed: med,
              id: med.id,
              name: med.name,
              price: med.price,
              activeIngredient: med.activeIngredient,
              suggestGeneric: false
            });
          }
        }
      }
    });

    setDetectedMedicines(detected);
    
    // Auto-select all detected items initially
    const initialSelection = {};
    detected.forEach(item => {
      initialSelection[item.id] = true;
    });
    setSelectedItems(initialSelection);
  };

  const toggleSelectItem = (id) => {
    setSelectedItems(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleAddSelectedToCart = () => {
    let addedCount = 0;
    detectedMedicines.forEach(item => {
      if (selectedItems[item.id]) {
        // If suggestGeneric is selected, add the generic equivalent, otherwise add the detected item
        const medToAdd = item.suggestGeneric ? item.genericMed : (item.brandMed || item.genericMed);
        addToCart(medToAdd, 1);
        addedCount++;
      }
    });

    if (addedCount > 0) {
      alert(`Successfully added ${addedCount} medicine(s) to your cart!`);
    }
  };

  const toggleSwapOption = (id) => {
    setDetectedMedicines(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, suggestGeneric: !item.suggestGeneric };
      }
      return item;
    }));
  };

  return (
    <div className="scanner-page-container">
      <div className="scanner-header">
        <div className="header-badge">
          <Sparkles size={14} />
          <span>AI Assisted Upload</span>
        </div>
        <h1>AI Prescription Scanner</h1>
        <p className="scanner-subtitle">
          Upload an image of your prescription. Our client-side OCR engine will extract the medicine names and automatically recommend bio-equivalent generic substitutes.
        </p>
      </div>

      <div className="scanner-grid-layout">
        {/* Left Side: Upload & Scan Control */}
        <div className="scanner-upload-card">
          <div className="card-header-row">
            <h3>Upload Prescription</h3>
            <button onClick={loadSamplePrescription} className="sample-test-btn">
              ⚡ Try Sample Prescription
            </button>
          </div>

          <div 
            onClick={() => fileInputRef.current.click()} 
            className={`dropzone-area ${previewUrl ? 'has-preview' : ''} ${loading ? 'scanning-active' : ''}`}
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleImageChange}
              accept="image/*"
              className="hidden-file-input"
              disabled={loading}
            />

            {previewUrl ? (
              <div className="preview-image-wrapper">
                <img src={previewUrl} alt="Prescription preview" className="prescription-preview-img" />
                {loading && <div className="laser-scanner-line" />}
              </div>
            ) : (
              <div className="dropzone-placeholder">
                <div className="dropzone-icon-circle">
                  <Upload size={28} />
                </div>
                <h4>Drag & Drop or Click to Upload Image</h4>
                <p>Supports PNG, JPG, or JPEG format prescriptions</p>
              </div>
            )}
          </div>

          {previewUrl && (
            <button 
              onClick={runOCR} 
              disabled={loading}
              className="start-scan-btn"
            >
              {loading ? (
                <>
                  <Loader2 className="animate-spin" size={18} />
                  <span>Processing OCR Engine...</span>
                </>
              ) : (
                <>
                  <ScanLine size={18} />
                  <span>Extract & Analyze Medicines</span>
                </>
              )}
            </button>
          )}

          {loading && (
            <div className="scan-progress-bar-container">
              <div className="progress-bar-meta">
                <span className="status-message">{statusText}</span>
                <span className="progress-percent">{progress}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}
        </div>

        {/* Right Side: Scan Results & Detected Items */}
        <div className="scanner-results-card">
          <h3>Detected Medicines</h3>

          {!loading && detectedMedicines.length === 0 && !extractedText && (
            <div className="results-empty-state">
              <FileText size={48} className="empty-state-icon" />
              <h4>No scan results yet</h4>
              <p>Upload a prescription image above and click "Extract & Analyze" or test with our sample prescription to see results.</p>
            </div>
          )}

          {detectedMedicines.length > 0 && (
            <div className="detected-items-container">
              <div className="detected-heading-bar">
                <span>Select Items to Add</span>
                <span className="savings-highlight-header">MediSave Recommendations Active</span>
              </div>

              <div className="detected-list">
                {detectedMedicines.map(item => {
                  const targetMed = item.suggestGeneric ? item.genericMed : (item.brandMed || item.genericMed);
                  const isSelected = selectedItems[item.id];

                  return (
                    <div 
                      key={item.id} 
                      className={`detected-item-row ${isSelected ? 'row-selected' : ''}`}
                    >
                      <button 
                        onClick={() => toggleSelectItem(item.id)}
                        className="checkbox-select-btn"
                      >
                        {isSelected ? (
                          <CheckSquare className="check-icon-active" size={20} />
                        ) : (
                          <Square className="check-icon-inactive" size={20} />
                        )}
                      </button>

                      <div className="detected-med-info">
                        <h4>{item.name}</h4>
                        <p className="ingredient-tag">Active Ingredient: {item.activeIngredient}</p>
                        
                        {item.brandMed && (
                          <div className="swap-selector-card">
                            <div className="swap-meta-row">
                              <span>Brand Price: <strong>₹{item.brandMed.price}</strong></span>
                              <span>Generic: <strong>₹{item.genericMed.price}</strong></span>
                            </div>
                            <div className="swap-toggle-control">
                              <label className="switch-wrapper">
                                <input 
                                  type="checkbox" 
                                  checked={item.suggestGeneric}
                                  onChange={() => toggleSwapOption(item.id)}
                                />
                                <span className="switch-slider" />
                              </label>
                              <span className="swap-toggle-label">
                                {item.suggestGeneric ? (
                                  <span className="success-txt">Generic Active (Save ₹{item.brandMed.price - item.genericMed.price})</span>
                                ) : (
                                  <span className="warn-txt">Brand Active (Click to swap & save)</span>
                                )}
                              </span>
                            </div>
                          </div>
                        )}
                      </div>

                      <div className="detected-price-box">
                        <span className="price-tag">₹{targetMed.price}</span>
                      </div>
                    </div>
                  );
                })}
              </div>

              <button 
                onClick={handleAddSelectedToCart}
                className="add-selected-cart-btn"
              >
                <ShoppingCart size={18} />
                <span>Add Selected to Cart</span>
              </button>
            </div>
          )}

          {extractedText && (
            <div className="raw-ocr-text-box">
              <div className="box-header">
                <h4>Raw Extracted Text (OCR Debugger)</h4>
              </div>
              <pre className="ocr-raw-output">{extractedText}</pre>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
