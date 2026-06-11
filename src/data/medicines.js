export const medicines = [
  {
    id: 'm1',
    name: 'Crocin Pain Relief',
    type: 'brand',
    price: 50,
    activeIngredient: 'Paracetamol',
    manufacturer: 'GlaxoSmithKline (GSK)',
    uses: 'Fever, headache, body ache, mild-to-moderate pain relief',
    description: 'Crocin is a widely trusted brand-name painkiller and antipyretic containing Paracetamol.',
    rating: 4.5,
    category: 'Analgesics',
    genericEquivalent: 'm1_gen'
  },
  {
    id: 'm1_gen',
    name: 'Paracetamol Generic',
    type: 'generic',
    price: 18,
    activeIngredient: 'Paracetamol',
    manufacturer: 'Cip-Labs Generics',
    uses: 'Fever, headache, body ache, mild-to-moderate pain relief',
    description: 'Generic formulation of Paracetamol, offering identical active therapeutic ingredients at a lower cost.',
    rating: 4.4,
    category: 'Analgesics',
    brandEquivalent: 'm1'
  },
  {
    id: 'm2',
    name: 'Lipitor 10mg',
    type: 'brand',
    price: 150,
    activeIngredient: 'Atorvastatin',
    manufacturer: 'Pfizer',
    uses: 'High cholesterol prevention, cardiovascular risk reduction',
    description: 'Lipitor is a top-selling statin medication used to lower bad cholesterol levels in the blood.',
    rating: 4.7,
    category: 'Cardiology',
    genericEquivalent: 'm2_gen'
  },
  {
    id: 'm2_gen',
    name: 'Atorvastatin Generic',
    type: 'generic',
    price: 45,
    activeIngredient: 'Atorvastatin',
    manufacturer: 'Zydus Generics',
    uses: 'High cholesterol prevention, cardiovascular risk reduction',
    description: 'Generic equivalent of Lipitor containing Atorvastatin. Prevents cholesterol buildup identically.',
    rating: 4.6,
    category: 'Cardiology',
    brandEquivalent: 'm2'
  },
  {
    id: 'm3',
    name: 'Augmentin 625 Duo',
    type: 'brand',
    price: 240,
    activeIngredient: 'Amoxicillin + Clavulanic Acid',
    manufacturer: 'GSK Pharmaceuticals',
    uses: 'Bacterial infections of throat, lungs, ears, and urinary tract',
    description: 'Augmentin is a combination antibiotic composed of Amoxicillin and Clavulanic Acid.',
    rating: 4.6,
    category: 'Antibiotics',
    genericEquivalent: 'm3_gen'
  },
  {
    id: 'm3_gen',
    name: 'Amoxicillin & Clavulanate Generic',
    type: 'generic',
    price: 80,
    activeIngredient: 'Amoxicillin + Clavulanic Acid',
    manufacturer: 'Alkem Laboratories',
    uses: 'Bacterial infections of throat, lungs, ears, and urinary tract',
    description: 'Generic broad-spectrum antibiotic equivalent to Augmentin, maintaining strict chemical bio-equivalence.',
    rating: 4.5,
    category: 'Antibiotics',
    brandEquivalent: 'm3'
  },
  {
    id: 'm4',
    name: 'Zantac 150mg',
    type: 'brand',
    price: 90,
    activeIngredient: 'Ranitidine',
    manufacturer: 'Sanofi',
    uses: 'Acid reflux, GERD, heartburn, stomach ulcers',
    description: 'Zantac is a popular H2 blocker that reduces acid production in the stomach.',
    rating: 4.3,
    category: 'Gastrointestinal',
    genericEquivalent: 'm4_gen'
  },
  {
    id: 'm4_gen',
    name: 'Ranitidine Generic',
    type: 'generic',
    price: 25,
    activeIngredient: 'Ranitidine',
    manufacturer: 'Cadila Healthcare',
    uses: 'Acid reflux, GERD, heartburn, stomach ulcers',
    description: 'Generic Ranitidine formulation providing rapid relief from acid indigestion and heartburn.',
    rating: 4.3,
    category: 'Gastrointestinal',
    brandEquivalent: 'm4'
  },
  {
    id: 'm5',
    name: 'Ventolin Inhaler',
    type: 'brand',
    price: 180,
    activeIngredient: 'Albuterol',
    manufacturer: 'GlaxoSmithKline (GSK)',
    uses: 'Asthma, COPD, bronchospasm, breathing difficulties',
    description: 'Ventolin is a fast-acting bronchodilator inhaler providing immediate relief from asthma attacks.',
    rating: 4.8,
    category: 'Pulmonology',
    genericEquivalent: 'm5_gen'
  },
  {
    id: 'm5_gen',
    name: 'Albuterol Sulfate Inhaler Generic',
    type: 'generic',
    price: 60,
    activeIngredient: 'Albuterol',
    manufacturer: 'Cipla Respiratory',
    uses: 'Asthma, COPD, bronchospasm, breathing difficulties',
    description: 'Generic albuterol inhaler delivering identical dosage delivery profiles and safety tolerances.',
    rating: 4.7,
    category: 'Pulmonology',
    brandEquivalent: 'm5'
  },
  {
    id: 'm6',
    name: 'Allegra 120mg',
    type: 'brand',
    price: 110,
    activeIngredient: 'Fexofenadine',
    manufacturer: 'Sanofi India',
    uses: 'Seasonal allergies, sneezing, runny nose, itchy throat',
    description: 'Allegra is an advanced non-drowsy antihistamine that blocks histamine receptors during allergic reactions.',
    rating: 4.4,
    category: 'Allergies',
    genericEquivalent: 'm6_gen'
  },
  {
    id: 'm6_gen',
    name: 'Fexofenadine Generic',
    type: 'generic',
    price: 35,
    activeIngredient: 'Fexofenadine',
    manufacturer: 'Sun Pharma',
    uses: 'Seasonal allergies, sneezing, runny nose, itchy throat',
    description: 'Generic antihistamine formulation offering identical non-drowsy allergy relief at a fraction of the cost.',
    rating: 4.4,
    category: 'Allergies',
    brandEquivalent: 'm6'
  },
  {
    id: 'm7',
    name: 'Amoxil 500mg',
    type: 'brand',
    price: 80,
    activeIngredient: 'Amoxicillin',
    manufacturer: 'GlaxoSmithKline (GSK)',
    uses: 'Ear, throat, sinus, and respiratory bacterial infections',
    description: 'Amoxil is a classical penicillin antibiotic widely prescribed for acute bacterial infections.',
    rating: 4.5,
    category: 'Antibiotics',
    genericEquivalent: 'm7_gen'
  },
  {
    id: 'm7_gen',
    name: 'Amoxicillin Generic',
    type: 'generic',
    price: 22,
    activeIngredient: 'Amoxicillin',
    manufacturer: 'Lupin Generics',
    uses: 'Ear, throat, sinus, and respiratory bacterial infections',
    description: 'Generic Amoxicillin capsule equivalent to Amoxil, strictly validated for identical absorption rates.',
    rating: 4.5,
    category: 'Antibiotics',
    brandEquivalent: 'm7'
  },
  {
    id: 'm8',
    name: 'Glucophage 500mg',
    type: 'brand',
    price: 70,
    activeIngredient: 'Metformin',
    manufacturer: 'Merck Serono',
    uses: 'Type 2 diabetes mellitus, blood sugar control',
    description: 'Glucophage is an oral antidiabetic medication that improves insulin sensitivity and controls blood glucose.',
    rating: 4.6,
    category: 'Endocrinology',
    genericEquivalent: 'm8_gen'
  },
  {
    id: 'm8_gen',
    name: 'Metformin Generic',
    type: 'generic',
    price: 18,
    activeIngredient: 'Metformin',
    manufacturer: 'Torrent Pharmaceuticals',
    uses: 'Type 2 diabetes mellitus, blood sugar control',
    description: 'Generic Metformin tablets bio-equivalent to Glucophage, helping manage diabetic blood sugar levels.',
    rating: 4.6,
    category: 'Endocrinology',
    brandEquivalent: 'm8'
  }
];

// Helper database functions
export const getGenericForBrand = (brandId) => {
  const brandMed = medicines.find(m => m.id === brandId && m.type === 'brand');
  if (!brandMed) return null;
  return medicines.find(m => m.id === brandMed.genericEquivalent);
};

export const getBrandForGeneric = (genericId) => {
  const genMed = medicines.find(m => m.id === genericId && m.type === 'generic');
  if (!genMed) return null;
  return medicines.find(m => m.id === genMed.brandEquivalent);
};

export const searchMedicines = (query) => {
  if (!query) return medicines;
  const q = query.toLowerCase();
  return medicines.filter(m => 
    m.name.toLowerCase().includes(q) || 
    m.activeIngredient.toLowerCase().includes(q) || 
    m.category.toLowerCase().includes(q)
  );
};
