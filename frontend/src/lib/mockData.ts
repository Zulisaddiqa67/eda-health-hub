export interface Pharmacy {
  id: number;
  email: string;
  phone: string;
  name?: string;
  address?: string;
  distance?: string;
  rating?: number;
  reviews?: number;
  isOpen?: boolean;
  isOnDuty?: boolean;
  hours?: string;
  specialties?: string[];
  stockIds?: number[];
  matchedMedicines?: Medicine[];
  matchCount?: number;
}

export interface Medicine {
  id: number;
  name: string;
  price: number;
  stockQuantity: number;
  isPrescriptionRequired: boolean;
  category?: string;
  description?: string;
  fullDescription?: string;
  image?: string;
  rating?: number;
  reviews?: number;
  pharmacyId?: number;
  pharmacyName?: string;
  discount?: string;
  usage?: string;
  sideEffects?: string;
  precautions?: string;
}

export const mockPharmacies: Pharmacy[] = [
  { id: 1, email: "sante@pharma.ci", phone: "+225 0102030405", name: "Health Pharmacy", address: "Commercial Street, Plateau", distance: "1.2 km", rating: 4.8, reviews: 124, isOpen: true, isOnDuty: true, hours: "24/7", specialties: ["Prescription", "Pain Relief", "Antibiotic", "Respiratory", "Vitamins", "Diabetes", "Cold/Flu"], stockIds: [1, 2, 3, 4, 109, 121] },
  { id: 2, email: "etoile@pharma.ci", phone: "+225 0506070809", name: "Star Pharmacy", address: "Boulevard VGE, Marcory", distance: "8 km", rating: 4.6, reviews: 89, isOpen: true, isOnDuty: false, hours: "08:00 - 22:00", specialties: ["General", "Pain Relief", "Digestion", "Heart Health", "Skin Care"], stockIds: [8, 105, 112, 118] },
  { id: 3, email: "lagune@pharma.ci", phone: "+225 0708091011", name: "Lagoon Pharmacy", address: "Avenue Chardy, Plateau", distance: "9 km", rating: 4.9, reviews: 312, isOpen: false, isOnDuty: false, hours: "08:00 - 20:00", specialties: ["Prescription", "Pain Relief", "Digestion", "Diabetes", "Skin Care"], stockIds: [15, 18, 108, 120] },
  { id: 4, email: "sud@pharma.ci", phone: "+225 0122334455", name: "South Pharmacy", address: "Zone 4, Marcory", distance: "4.0 km", rating: 4.3, reviews: 56, isOpen: true, isOnDuty: true, hours: "24/7", specialties: ["General", "Pain Relief", "Heart Health", "First Aid"], stockIds: [101, 111, 116] },
  { id: 5, email: "nord@pharma.ci", phone: "+225 0555667788", name: "North Pharmacy", address: "Cocody Centre", distance: "5.5 km", rating: 3, reviews: 201, isOpen: true, isOnDuty: false, hours: "08:00 - 23:00", specialties: ["Prescription", "Antibiotic", "Allergy", "Baby Care", "Cold/Flu"], stockIds: [102, 106, 114, 123] },
  { id: 6, email: "central@pharma.ci", phone: "+225 0133445566", name: "Central Care Pharmacy", address: "Treichville Market Area", distance: "2.1 km", rating: 4.5, reviews: 145, isOpen: true, isOnDuty: true, hours: "24/7", specialties: ["General", "First Aid", "Respiratory", "Skin Care"], stockIds: [103, 115, 119] },
  { id: 7, email: "medlife@pharma.ci", phone: "+225 0744556677", name: "MedLife Pharmacy", address: "Riviera Palmeraie", distance: "6.8 km", rating: 3.2, reviews: 320, isOpen: true, isOnDuty: false, hours: "07:30 - 21:00", specialties: ["Specialist", "Prescription", "Vitamins", "Heart Health", "Mental Health"], stockIds: [104, 110, 117] },
  { id: 8, email: "family@pharma.ci", phone: "+225 0566778899", name: "Family Pharma", address: "Yopougon, Bel Air", distance: "8.5 km", rating: 4.4, reviews: 88, isOpen: false, isOnDuty: false, hours: "08:00 - 20:00", specialties: ["General", "Allergy", "Baby Care", "Cold/Flu"], stockIds: [110, 107, 113, 122] },
];

export const mockMedicines: Medicine[] = [
  // --- PAIN RELIEF ---
  {
    id: 1,
    name: "Panadol Biru 500 mg",
    description: "Pereda nyeri dan demam.",
    fullDescription: "Panadol mengandung Paracetamol. Obat ini digunakan untuk meredakan sakit kepala, sakit gigi, dan menurunkan demam. Aman di lambung jika dikonsumsi sesuai dosis. Bekerja cepat meredakan nyeri ringan hingga sedang.",
    image: "https://v1.halodoc.com/v1/halodoc/products/1252_2-10-2023_10-53-48.webp",
    price: 12500, rating: 4.9, reviews: 5400, stockQuantity: 100, isPrescriptionRequired: false,
    category: "Pain Relief", pharmacyId: 1, pharmacyName: "Health Pharmacy", discount: "Promo",
    usage: "1-2 tablets every 4-6 hours, Max 8 tablets in 24 hours.",
    sideEffects: "Rarely causes side effects. Skin rash or allergic reactions in sensitive individuals.",
    precautions: "Do not take with other paracetamol-containing drugs."
  },
  {
    id: 8,
    name: "Panadol Biru 500 mg",
    description: "Paracetamol for pain.",
    fullDescription: "Imported Panadol variants for general wellness. Trusted worldwide for effective relief. Contains 500mg Paracetamol per tablet.",
    image: "https://v1.halodoc.com/v1/halodoc/products/1252_2-10-2023_10-53-48.webp",
    price: 13000, rating: 4.8, reviews: 800, stockQuantity: 40, isPrescriptionRequired: false,
    category: "Pain Relief", pharmacyId: 2, pharmacyName: "Star Pharmacy",
    usage: "1-2 tablets every 4-6 hours.", sideEffects: "None if taken as directed.", precautions: "Avoid alcohol."
  },
  {
    id: 15,
    name: "Panadol Biru 500 mg",
    description: "Harga ekonomis.",
    fullDescription: "Stok melimpah untuk kebutuhan komunitas. Paracetamol efektif untuk demam dan nyeri.",
    image: "https://v1.halodoc.com/v1/halodoc/products/1252_2-10-2023_10-53-48.webp",
    price: 11900, rating: 4.8, reviews: 2100, stockQuantity: 500, isPrescriptionRequired: false,
    category: "Pain Relief", pharmacyId: 3, pharmacyName: "Lagoon Pharmacy", discount: "Bulk Buy",
    usage: "1-2 tablets every 4-6 hours.", sideEffects: "Rarely causes side effects.", precautions: "Do not exceed maximum daily dose."
  },
  {
    id: 101,
    name: "Ibuprofen 400 mg",
    description: "Fast-acting anti-inflammatory.",
    fullDescription: "Non-steroidal anti-inflammatory drug (NSAID) used to reduce fever, pain, and inflammation. Highly effective for menstrual cramps, arthritis, and muscle aches.",
    image: "https://v1.halodoc.com/v1/halodoc/products/1254_4-7-2023_16-45-12.webp",
    price: 8500, rating: 4.6, reviews: 320, stockQuantity: 85, isPrescriptionRequired: false,
    category: "Pain Relief", pharmacyId: 4, pharmacyName: "South Pharmacy",
    usage: "1 tablet every 6-8 hours with food.",
    sideEffects: "Stomach upset, mild heartburn, nausea.",
    precautions: "Do not use if you have a history of stomach ulcers."
  },

  // --- ANTIBIOTIC ---
  {
    id: 2,
    name: "Amoxicillin 500 mg",
    description: "Antibiotik infeksi bakteri.",
    fullDescription: "Amoxicillin adalah antibiotik penicillin yang digunakan untuk mengobati berbagai infeksi bakteri seperti infeksi saluran pernapasan, telinga, kulit, dan saluran kemih.",
    image: "https://v1.halodoc.com/v1/halodoc/products/17_5-7-2023_10-41-15.webp",
    price: 5000, rating: 4.7, reviews: 1200, stockQuantity: 50, isPrescriptionRequired: true,
    category: "Antibiotic", pharmacyId: 1, pharmacyName: "Health Pharmacy",
    usage: "Usually taken every 8 or 12 hours. Must complete the full course.",
    sideEffects: "Nausea, vomiting, diarrhea, or rash.",
    precautions: "Consult if you have penicillin allergy or kidney disease."
  },
  {
    id: 102,
    name: "Azithromycin 500 mg",
    description: "Macrolide antibiotic.",
    fullDescription: "Used to treat a wide variety of bacterial infections, including respiratory infections, skin infections, and ear infections. Known for its shorter treatment course.",
    image: "https://images.unsplash.com/photo-1471864190281-ad5f9f338b2f?auto=format&fit=crop&q=80&w=400&h=400",
    price: 18000, rating: 4.9, reviews: 450, stockQuantity: 30, isPrescriptionRequired: true,
    category: "Antibiotic", pharmacyId: 5, pharmacyName: "North Pharmacy",
    usage: "1 tablet daily for 3 to 5 days as prescribed.",
    sideEffects: "Diarrhea, stomach pain, dizziness.",
    precautions: "Take 1 hour before or 2 hours after meals."
  },

  // --- RESPIRATORY ---
  {
    id: 3,
    name: "Ventolin Inhaler",
    description: "Reliever untuk asma.",
    fullDescription: "Salbutamol sulfate inhaler dirancang untuk melegakan pernapasan dengan cepat pada penderita asma atau Penyakit Paru Obstruktif Kronik (PPOK). Membuka saluran udara di paru-paru.",
    image: "https://v1.halodoc.com/v1/halodoc/products/7041_2-10-2023_16-43-34.webp",
    price: 125000, rating: 4.8, reviews: 890, stockQuantity: 20, isPrescriptionRequired: true,
    category: "Respiratory", pharmacyId: 1, pharmacyName: "Health Pharmacy",
    usage: "1-2 puffs as needed for symptoms. Do not exceed 8 puffs in 24 hours.",
    sideEffects: "Tremor, headache, or rapid heartbeat.",
    precautions: "Rinse mouth after use. Contact doctor if relief is not achieved."
  },
  {
    id: 103,
    name: "Ventolin Inhaler",
    description: "Quick acting Relief.",
    fullDescription: "Essential respiratory support available with valid prescription. Works within minutes to relax airways and improve breathing.",
    image: "https://v1.halodoc.com/v1/halodoc/products/7041_2-10-2023_16-43-34.webp",
    price: 128000, rating: 4.8, reviews: 200, stockQuantity: 15, isPrescriptionRequired: true,
    category: "Respiratory", pharmacyId: 6, pharmacyName: "Central Care Pharmacy",
    usage: "1-2 inhalations as needed. Consult doctor for regular dosing.",
    sideEffects: "Shakiness, nervousness, or faster heart rate.",
    precautions: "Always carry your inhaler. Inform doctor if usage increases."
  },

  // --- VITAMINS ---
  {
    id: 4,
    name: "Enervon-C 30 Tablet",
    description: "Suplemen Vitamin C & B kompleks.",
    fullDescription: "Suplemen multivitamin yang mengandung Vitamin C 500mg and B Kompleks. Sangat baik dikonsumsi setiap hari untuk menjaga daya tahan tubuh agar tidak mudah sakit, serta membantu proses pemulihan.",
    image: "https://v1.halodoc.com/v1/halodoc/products/104_20-9-2023_14-38-34.webp",
    price: 35000, rating: 4.9, reviews: 12000, stockQuantity: 150, isPrescriptionRequired: false,
    category: "Vitamins", pharmacyId: 1, pharmacyName: "Health Pharmacy",
    usage: "1 tablet daily after meal.",
    sideEffects: "Urine may turn bright yellow.",
    precautions: "Individuals with kidney stones should consult a doctor."
  },
  {
    id: 104,
    name: "Sangobion 10 Kapsul",
    description: "Iron supplement for anemia.",
    fullDescription: "Helps to replenish iron stores in the body and treat anemia. Contains Ferrous Gluconate, Vitamin C, Folic Acid, and Vitamin B12.",
    image: "https://v1.halodoc.com/v1/halodoc/products/102_20-9-2023_14-55-46.webp",
    price: 18500, rating: 4.7, reviews: 3100, stockQuantity: 120, isPrescriptionRequired: false,
    category: "Vitamins", pharmacyId: 7, pharmacyName: "MedLife Pharmacy",
    usage: "1 capsule daily during or after meals.",
    sideEffects: "Dark stools, mild constipation.",
    precautions: "Do not consume with milk, tea, or coffee as they inhibit iron absorption."
  },

  // --- DIGESTION ---
  {
    id: 18,
    name: "Gaviscon Liquid 250ml",
    description: "Liquid antacid.",
    fullDescription: "Formulasi premium liquid antacid. Membentuk lapisan pelindung di atas isi lambung untuk mencegah asam naik ke kerongkongan. Sangat efektif untuk GERD and heartburn.",
    image: "https://v1.halodoc.com/v1/halodoc/products/2521_4-7-2023_14-35-12.webp",
    price: 92000, rating: 4.9, reviews: 450, stockQuantity: 30, isPrescriptionRequired: false,
    category: "Digestion", pharmacyId: 3, pharmacyName: "Lagoon Pharmacy",
    usage: "10-20ml after meals and at bedtime.",
    sideEffects: "Constipation or diarrhea in some cases.",
    precautions: "Contains sodium. Consult if on low-sodium diet."
  },
  {
    id: 105,
    name: "Promag 12 Tablet",
    description: "Chewable antacid tablets.",
    fullDescription: "Fast relief from stomach ulcers, gastritis, hyperacidity, and flatulence. Contains Hydrotalcite and Magnesium Milk.",
    image: "https://v1.halodoc.com/v1/halodoc/products/43_7-7-2023_12-23-45.webp",
    price: 9500, rating: 4.8, reviews: 8600, stockQuantity: 400, isPrescriptionRequired: false,
    category: "Digestion", pharmacyId: 2, pharmacyName: "Star Pharmacy",
    usage: "Chew 1-2 tablets before meals or when experiencing symptoms.",
    sideEffects: "Mild constipation or diarrhea.",
    precautions: "Do not use continuously for more than 2 weeks."
  },

  // --- ALLERGY ---
  {
    id: 106,
    name: "Cetirizine 10 mg",
    description: "Non-drowsy allergy relief.",
    fullDescription: "Effective daily antihistamine to treat symptoms of hay fever, dust allergies, and pet allergies. Provides relief from sneezing, runny nose, and itchy eyes.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400&h=400",
    price: 22000, rating: 4.8, reviews: 1450, stockQuantity: 200, isPrescriptionRequired: false,
    category: "Allergy", pharmacyId: 5, pharmacyName: "North Pharmacy",
    usage: "1 tablet daily. Can be taken with or without food.",
    sideEffects: "Mild drowsiness in rare cases, dry mouth.",
    precautions: "Avoid alcohol consumption while taking this medication."
  },
  {
    id: 107,
    name: "Cetirizine 10 mg",
    description: "Non-drowsy allergy relief.",
    fullDescription: "Effective daily antihistamine to treat symptoms of hay fever, dust allergies, and pet allergies. Trusted by millions for itch-free days.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400&h=400",
    price: 21500, rating: 4.8, reviews: 900, stockQuantity: 150, isPrescriptionRequired: false,
    category: "Allergy", pharmacyId: 8, pharmacyName: "Family Pharma", discount: "Best Price",
    usage: "1 tablet daily at bedtime.",
    sideEffects: "Dry mouth or minor sleepiness.",
    precautions: "Consult if you have kidney or liver issues."
  },

  // --- DIABETES ---
  {
    id: 108,
    name: "Metformin 500 mg",
    description: "Type 2 Diabetes Management.",
    fullDescription: "Oral antidiabetic medicine used to control high blood sugar levels. Helps your body respond better to the insulin it makes naturally.",
    image: "https://images.unsplash.com/photo-1471864190281-ad5f9f338b2f?auto=format&fit=crop&q=80&w=400&h=400",
    price: 15000, rating: 4.6, reviews: 890, stockQuantity: 300, isPrescriptionRequired: true,
    category: "Diabetes", pharmacyId: 3, pharmacyName: "Lagoon Pharmacy",
    usage: "Take with meals to reduce stomach upset. Dose as prescribed.",
    sideEffects: "Nausea, stomach pain, diarrhea, metallic taste.",
    precautions: "Monitor kidney function regularly. Do not crush or chew extended-release tablets."
  },
  {
    id: 109,
    name: "Accu-Chek Active Strips",
    description: "Blood glucose test strips (50s).",
    fullDescription: "High-accuracy test strips for the Accu-Chek Active blood glucose meter. Requires only a tiny blood drop for fast results. Essential for regular monitoring.",
    image: "https://images.unsplash.com/photo-1603398938378-e54eab446ddd?auto=format&fit=crop&q=80&w=400&h=400",
    price: 245000, rating: 4.9, reviews: 210, stockQuantity: 40, isPrescriptionRequired: false,
    category: "Diabetes", pharmacyId: 1, pharmacyName: "Health Pharmacy", discount: "Essential",
    usage: "Follow instructions provided with your blood glucose monitor.",
    sideEffects: "None.",
    precautions: "Keep strips in original container. Do not use after expiry."
  },

  // --- HEART HEALTH ---
  {
    id: 110,
    name: "Amlodipine 5 mg",
    description: "Blood pressure medication.",
    fullDescription: "Calcium channel blocker used to lower blood pressure and prevent chest pain (angina). Lowers the risk of stroke and heart attack.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400&h=400",
    price: 12000, rating: 4.7, reviews: 1120, stockQuantity: 500, isPrescriptionRequired: true,
    category: "Heart Health", pharmacyId: 7, pharmacyName: "MedLife Pharmacy",
    usage: "1 tablet daily, preferably at the same time each day.",
    sideEffects: "Swelling of ankles, dizziness, flushing.",
    precautions: "Do not consume grapefruit or grapefruit juice while on this medication."
  },
  {
    id: 111,
    name: "Amlodipine 5 mg",
    description: "Blood pressure medication.",
    fullDescription: "Calcium channel blocker used to lower blood pressure. Helps keep your heart healthy and reduces risk of cardiac events.",
    image: "https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400&h=400",
    price: 11500, rating: 4.7, reviews: 650, stockQuantity: 200, isPrescriptionRequired: true,
    category: "Heart Health", pharmacyId: 4, pharmacyName: "South Pharmacy",
    usage: "1 tablet daily. Do not skip doses.",
    sideEffects: "May cause minor ankle swelling.",
    precautions: "Monitor blood pressure regularly."
  },
  {
    id: 112,
    name: "Aspirin 81 mg (Low Dose)",
    description: "Heart attack prevention.",
    fullDescription: "Enteric-coated low dose aspirin. Used daily to thin the blood and prevent blood clots, reducing the risk of heart attacks and strokes.",
    image: "https://images.unsplash.com/photo-1471864190281-ad5f9f338b2f?auto=format&fit=crop&q=80&w=400&h=400",
    price: 45000, rating: 4.8, reviews: 3400, stockQuantity: 120, isPrescriptionRequired: false,
    category: "Heart Health", pharmacyId: 2, pharmacyName: "Star Pharmacy",
    usage: "1 tablet daily as directed by a physician.",
    sideEffects: "Upset stomach, easy bruising.",
    precautions: "Do not use if you have a bleeding disorder or stomach ulcers."
  },

  // --- BABY CARE ---
  {
    id: 113,
    name: "Sanmol Drop 15ml",
    description: "Fever relief for babies.",
    fullDescription: "Liquid paracetamol specifically formulated for infants and babies. Comes with a precision dropper for accurate dosing. Pleasant fruit flavor.",
    image: "https://v1.halodoc.com/v1/halodoc/products/568_20-9-2023_15-12-11.webp",
    price: 21000, rating: 4.9, reviews: 5600, stockQuantity: 90, isPrescriptionRequired: false,
    category: "Baby Care", pharmacyId: 8, pharmacyName: "Family Pharma",
    usage: "Dose based on baby's weight. Usually 0.6ml to 1.2ml every 4-6 hours.",
    sideEffects: "Extremely rare when dosed correctly.",
    precautions: "Never exceed the stated dose. Do not use alongside other paracetamol products."
  },
  {
    id: 114,
    name: "Sudocrem Antiseptic 125g",
    description: "Diaper rash healing cream.",
    fullDescription: "Clinically proven to soothe and heal baby's delicate skin. Forms a protective barrier to prevent irritation from wetness.",
    image: "https://images.unsplash.com/photo-1616671285442-880224f80c6d?auto=format&fit=crop&q=80&w=400&h=400",
    price: 115000, rating: 5.0, reviews: 12000, stockQuantity: 65, isPrescriptionRequired: false,
    category: "Baby Care", pharmacyId: 5, pharmacyName: "North Pharmacy",
    usage: "Apply a thin layer to clean, dry skin at every diaper change.",
    sideEffects: "None.",
    precautions: "For external use only. Avoid contact with eyes."
  },

  // --- FIRST AID ---
  {
    id: 115,
    name: "Betadine Solution 30 ml",
    description: "Antiseptic for minor cuts.",
    fullDescription: "Povidone-Iodine 10% solution. Kills bacteria, viruses, and fungi instantly to prevent infection in minor cuts, scrapes, and burns.",
    image: "https://v1.halodoc.com/v1/halodoc/products/152_4-7-2023_14-46-56.webp",
    price: 28500, rating: 4.8, reviews: 3100, stockQuantity: 150, isPrescriptionRequired: false,
    category: "First Aid", pharmacyId: 6, pharmacyName: "Central Care Pharmacy",
    usage: "Apply directly to the cleaned wound area 1-3 times daily.",
    sideEffects: "Local skin irritation in rare cases.",
    precautions: "Do not use on extensive burns or deep puncture wounds without medical advice."
  },
  {
    id: 116,
    name: "Hansaplast Plasters (100s)",
    description: "Water-resistant bandages.",
    fullDescription: "Breathable, water-resistant adhesive bandages. Strong adhesion to protect wounds from dirt and bacteria.",
    image: "https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=400&h=400",
    price: 15000, rating: 4.9, reviews: 890, stockQuantity: 300, isPrescriptionRequired: false,
    category: "First Aid", pharmacyId: 4, pharmacyName: "South Pharmacy",
    usage: "Apply as needed to clean, dry skin over small wounds.",
    sideEffects: "Minor skin irritation from adhesive.",
    precautions: "Discard each plaster after single use."
  },

  // --- MENTAL HEALTH ---
  {
    id: 117,
    name: "Sertraline 50 mg",
    description: "SSRI Antidepressant.",
    fullDescription: "Used to treat depression, panic attacks, obsessive-compulsive disorder, and post-traumatic stress disorder. Helps restore the balance of serotonin in the brain.",
    image: "https://images.unsplash.com/photo-1471864190281-ad5f9f338b2f?auto=format&fit=crop&q=80&w=400&h=400",
    price: 45000, rating: 4.5, reviews: 410, stockQuantity: 60, isPrescriptionRequired: true,
    category: "Mental Health", pharmacyId: 7, pharmacyName: "MedLife Pharmacy",
    usage: "1 tablet daily, in the morning or evening.",
    sideEffects: "Nausea, sleep disturbances, dry mouth, dizziness.",
    precautions: "Do not stop taking suddenly. May take 2-4 weeks to feel full benefits."
  },

  // --- SKIN CARE ---
  {
    id: 118,
    name: "Daktarin Cream 5g",
    description: "Antifungal skin cream.",
    fullDescription: "Contains Miconazole Nitrate. Highly effective against fungal infections of the skin, including athlete's foot, ringworm, and sweat rash.",
    image: "https://v1.halodoc.com/v1/halodoc/products/3547_4-7-2023_16-16-11.webp",
    price: 32000, rating: 4.7, reviews: 1150, stockQuantity: 80, isPrescriptionRequired: false,
    category: "Skin Care", pharmacyId: 2, pharmacyName: "Star Pharmacy",
    usage: "Apply to the affected area twice daily for 2-4 weeks.",
    sideEffects: "Mild burning or redness at the application site.",
    precautions: "Continue use for 1 week after symptoms disappear to prevent relapse."
  },
  {
    id: 119,
    name: "Daktarin Cream 5g",
    description: "Antifungal skin cream.",
    fullDescription: "Highly effective against fungal infections of the skin. Relieves itching and burning quickly while treating the root cause.",
    image: "https://v1.halodoc.com/v1/halodoc/products/3547_4-7-2023_16-16-11.webp",
    price: 34500, rating: 4.7, reviews: 620, stockQuantity: 45, isPrescriptionRequired: false,
    category: "Skin Care", pharmacyId: 6, pharmacyName: "Central Care Pharmacy",
    usage: "Apply thin layer to affected area twice daily.",
    sideEffects: "Local skin irritation.",
    precautions: "For external use only."
  },
  {
    id: 120,
    name: "Hydrocortisone Cream 1%",
    description: "Mild topical steroid.",
    fullDescription: "Reduces inflammation, swelling, itching, and redness. Ideal for eczema, dermatitis, and insect bites.",
    image: "https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=400&h=400",
    price: 18500, rating: 4.6, reviews: 920, stockQuantity: 110, isPrescriptionRequired: false,
    category: "Skin Care", pharmacyId: 3, pharmacyName: "Lagoon Pharmacy",
    usage: "Apply a thin layer to the affected area 1-2 times daily.",
    sideEffects: "Skin thinning if used long-term.",
    precautions: "Do not use on the face or broken skin unless directed by a doctor."
  },

  // --- COLD / FLU ---
  {
    id: 121,
    name: "Vicks Formula 44 (130ml)",
    description: "Dry cough syrup.",
    fullDescription: "Contains Dextromethorphan to suppress dry, non-productive coughs. Coats the throat for instant soothing relief.",
    image: "https://v1.halodoc.com/v1/halodoc/products/121_20-9-2023_15-05-34.webp",
    price: 24500, rating: 4.8, reviews: 2900, stockQuantity: 140, isPrescriptionRequired: false,
    category: "Cold/Flu", pharmacyId: 1, pharmacyName: "Health Pharmacy",
    usage: "Adults: 2 teaspoons every 4-6 hours.",
    sideEffects: "Mild drowsiness, nausea.",
    precautions: "Do not use for productive (phlegm) coughs."
  },
  {
    id: 122,
    name: "Vicks Formula 44 (130ml)",
    description: "Dry cough syrup.",
    fullDescription: "Contains Dextromethorphan to suppress dry, non-productive coughs. Effective relief for nagging nighttime coughs.",
    image: "https://v1.halodoc.com/v1/halodoc/products/121_20-9-2023_15-05-34.webp",
    price: 22000, rating: 4.8, reviews: 1100, stockQuantity: 300, isPrescriptionRequired: false,
    category: "Cold/Flu", pharmacyId: 8, pharmacyName: "Family Pharma", discount: "Clearance",
    usage: "2-4 teaspoons every 6 hours.",
    sideEffects: "Possible drowsiness.",
    precautions: "Consult if cough lasts more than 7 days."
  },
  {
    id: 123,
    name: "Tolak Angin Cair 12 Sachet",
    description: "Herbal cold and flu remedy.",
    fullDescription: "Traditional Indonesian herbal blend of ginger, honey, and mint. Highly effective for relieving cold symptoms, flatulence, and boosting immunity.",
    image: "https://v1.halodoc.com/v1/halodoc/products/52_21-9-2023_16-12-34.webp",
    price: 42000, rating: 4.9, reviews: 18000, stockQuantity: 400, isPrescriptionRequired: false,
    category: "Cold/Flu", pharmacyId: 5, pharmacyName: "North Pharmacy",
    usage: "Drink 1 sachet directly or mix with warm water up to 3 times a day.",
    sideEffects: "None known.",
    precautions: "Not recommended for pregnant women."
  }
];