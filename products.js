const productsData = [
  {
    "name": "Aciloc 150 Tab 30's",
    "company": "Cadila",
    "salt": "Ranitidine 150mg",
    "mrp": 46.2
  },
  {
    "name": "Aciloc RD 20 Tab 15's",
    "company": "Cadila",
    "salt": "Omeprazole 20mg + Domperidone 10mg",
    "mrp": 82.5
  },
  {
    "name": "Acyclosure P Tab 10's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Aceclofenac 100mg + Paracetamol 325mg",
    "mrp": 65.0
  },
  {
    "name": "Acyclosure SP Tab 10's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
    "mrp": 115.0
  },
  {
    "name": "Aldigesic-P Tab 15's",
    "company": "Alkem Laboratories",
    "salt": "Aceclofenac 100mg + Paracetamol 325mg",
    "mrp": 118.0
  },
  {
    "name": "Aldigesic-SP Forte Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
    "mrp": 135.0
  },
  {
    "name": "Aldigesic-SP Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
    "mrp": 119.5
  },
  {
    "name": "Alerid Tab 10's",
    "company": "Cipla",
    "salt": "Cetirizine 10mg",
    "mrp": 21.85
  },
  {
    "name": "Alkasol Oral Solution 100ml",
    "company": "Stadmed",
    "salt": "Disodium Hydrogen Citrate 1.4gm/5ml",
    "mrp": 124.0
  },
  {
    "name": "Alkof-DX Syrup 100ml",
    "company": "Alkem Laboratories",
    "salt": "Dextromethorphan HBr 10mg + Chlorpheniramine Maleate 2mg + Phenylephrine 5mg",
    "mrp": 98.0
  },
  {
    "name": "Allegra 120mg Tab 10's",
    "company": "Sanofi",
    "salt": "Fexofenadine 120mg",
    "mrp": 238.5
  },
  {
    "name": "Allegra 180mg Tab 10's",
    "company": "Sanofi",
    "salt": "Fexofenadine 180mg",
    "mrp": 274.0
  },
  {
    "name": "Allergin-L Tab 10's",
    "company": "Cipla",
    "salt": "Levocetirizine 5mg",
    "mrp": 91.94
  },
  {
    "name": "Althrocin 250 Tab 10's",
    "company": "Alembic",
    "salt": "Erythromycin 250mg",
    "mrp": 62.5
  },
  {
    "name": "Althrocin 500 Tab 10's",
    "company": "Alembic",
    "salt": "Erythromycin 500mg",
    "mrp": 118.0
  },
  {
    "name": "Ambrodil-S Syrup 100ml",
    "company": "Aristo",
    "salt": "Ambroxol 15mg + Salbutamol 1mg",
    "mrp": 76.0
  },
  {
    "name": "Amlokind-AT Tab 15's",
    "company": "Mankind",
    "salt": "Amlodipine 5mg + Atenolol 50mg",
    "mrp": 68.5
  },
  {
    "name": "Amlopress-AT Tab 15's",
    "company": "Cipla",
    "salt": "Amlodipine 5mg + Atenolol 50mg",
    "mrp": 148.0
  },
  {
    "name": "Amoxyclav 625 Tab 10's",
    "company": "Cipla",
    "salt": "Amoxycillin 500mg + Clavulanic Acid 125mg",
    "mrp": 204.5
  },
  {
    "name": "Asthakind-DX Syrup 100ml",
    "company": "Mankind",
    "salt": "Dextromethorphan 10mg + Chlorpheniramine 2mg + Phenylephrine 5mg",
    "mrp": 99.0
  },
  {
    "name": "Atarax 25mg Tab 15's",
    "company": "Dr Reddy's",
    "salt": "Hydroxyzine 25mg",
    "mrp": 96.0
  },
  {
    "name": "Augmentin 625 Duo Tab 10's",
    "company": "GSK",
    "salt": "Amoxycillin 500mg + Clavulanic Acid 125mg",
    "mrp": 223.4
  },
  {
    "name": "Azee 250 Tab 6's",
    "company": "Cipla",
    "salt": "Azithromycin 250mg",
    "mrp": 78.5
  },
  {
    "name": "Azee 500 Tab 5's",
    "company": "Cipla",
    "salt": "Azithromycin 500mg",
    "mrp": 131.5
  },
  {
    "name": "Azithral 500 Tab 5's",
    "company": "Alembic",
    "salt": "Azithromycin 500mg",
    "mrp": 132.0
  },
  {
    "name": "Becosules Cap 20's",
    "company": "Pfizer",
    "salt": "B-Complex Forte with Vitamin C",
    "mrp": 54.8
  },
  {
    "name": "Becosules Z Cap 20's",
    "company": "Pfizer",
    "salt": "B-Complex with Vitamin C & Zinc",
    "mrp": 62.5
  },
  {
    "name": "Benadryl Cough Formula 100ml",
    "company": "JNTL",
    "salt": "Diphenhydramine 14.08mg + Ammonium Chloride 138mg",
    "mrp": 134.0
  },
  {
    "name": "Best Health Cap 50's",
    "company": "Ayurvedic",
    "salt": "Ashwagandha, Anantmool, Shankhapushpi, Amlaki, Satmuli, Brahmi & Shilajit",
    "mrp": 255.0
  },
  {
    "name": "Betadine 10% Ointment 20gm",
    "company": "Win-Medicare",
    "salt": "Povidone-Iodine 10% w/w",
    "mrp": 138.0
  },
  {
    "name": "Betnovate-C Cream 30gm",
    "company": "GSK",
    "salt": "Betamethasone 0.1% + Clioquinol 3%",
    "mrp": 64.5
  },
  {
    "name": "Betnovate-N Cream 25gm",
    "company": "GSK",
    "salt": "Betamethasone 0.1% + Neomycin 0.5%",
    "mrp": 61.2
  },
  {
    "name": "Bo-Lax Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Bisacodyl 5mg",
    "mrp": 18.0
  },
  {
    "name": "Burn Heal Ointment 15gm",
    "company": "Cipla",
    "salt": "Silver Nitrate 0.2% + Chlorhexidine Gluconate 0.2%",
    "mrp": 76.0
  },
  {
    "name": "Calpol 500 Tab 15's",
    "company": "GSK",
    "salt": "Paracetamol 500mg",
    "mrp": 15.8
  },
  {
    "name": "Calpol 650 Tab 15's",
    "company": "GSK",
    "salt": "Paracetamol 650mg",
    "mrp": 33.7
  },
  {
    "name": "Candid Cream 30gm",
    "company": "Glenmark",
    "salt": "Clotrimazole 1% w/w",
    "mrp": 146.0
  },
  {
    "name": "Candid Dusting Powder 100gm",
    "company": "Glenmark",
    "salt": "Clotrimazole 1% w/w",
    "mrp": 168.0
  },
  {
    "name": "Candid-B Cream 20gm",
    "company": "Glenmark",
    "salt": "Clotrimazole 1% + Beclomethasone 0.025%",
    "mrp": 154.0
  },
  {
    "name": "Cefix 200 Tab 10's",
    "company": "Cipla",
    "salt": "Cefixime 200mg",
    "mrp": 109.5
  },
  {
    "name": "Cephal-500 Cap 10's",
    "company": "Alembic",
    "salt": "Cephalexin 500mg",
    "mrp": 192.0
  },
  {
    "name": "Cheston Cold Tab 10's",
    "company": "Cipla",
    "salt": "Cetirizine 5mg + Paracetamol 325mg + Phenylephrine 10mg",
    "mrp": 48.5
  },
  {
    "name": "Chymoral Forte Tab 20's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Trypsin-Chymotrypsin 100000 AU",
    "mrp": 445.0
  },
  {
    "name": "Cifran 500 Tab 10's",
    "company": "Sun Pharma",
    "salt": "Ciprofloxacin 500mg",
    "mrp": 48.0
  },
  {
    "name": "Cilogard 10 Tab 15's",
    "company": "Cipla",
    "salt": "Cilnidipine 10mg",
    "mrp": 148.0
  },
  {
    "name": "Cipcal 500 Tab 15's",
    "company": "Cipla",
    "salt": "Calcium Carbonate 1250mg + Vitamin D3 250 IU",
    "mrp": 94.5
  },
  {
    "name": "Cipcal HD 12 Tab 15's",
    "company": "Cipla",
    "salt": "Calcium Carbonate 1250mg + Vitamin D3 2000 IU",
    "mrp": 158.0
  },
  {
    "name": "Cipladine Ointment 20gm",
    "company": "Cipla",
    "salt": "Povidone-Iodine 5% w/w",
    "mrp": 62.0
  },
  {
    "name": "Ciplox 500 Tab 10's",
    "company": "Cipla",
    "salt": "Ciprofloxacin 500mg",
    "mrp": 46.8
  },
  {
    "name": "Ciplox Eye/Ear Drops 10ml",
    "company": "Cipla",
    "salt": "Ciprofloxacin 0.3% w/v",
    "mrp": 19.6
  },
  {
    "name": "Ciplox-D Eye/Ear Drops 10ml",
    "company": "Cipla",
    "salt": "Ciprofloxacin 0.3% + Dexamethasone 0.1%",
    "mrp": 26.5
  },
  {
    "name": "Cipmol 500 Tab 15's",
    "company": "Cipla",
    "salt": "Paracetamol 500mg",
    "mrp": 15.8
  },
  {
    "name": "Cipmol Suspension 60ml",
    "company": "Cipla",
    "salt": "Paracetamol 250mg/5ml",
    "mrp": 42.0
  },
  {
    "name": "Cipmox 500 Cap 15's",
    "company": "Cipla",
    "salt": "Amoxycillin 500mg",
    "mrp": 112.0
  },
  {
    "name": "Clavam 625 Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Amoxycillin 500mg + Clavulanic Acid 125mg",
    "mrp": 223.4
  },
  {
    "name": "Clocip Cream 15gm",
    "company": "Cipla",
    "salt": "Clotrimazole 1% w/w",
    "mrp": 49.0
  },
  {
    "name": "Clocip-AF Powder 100gm",
    "company": "Cipla",
    "salt": "Clotrimazole 1% w/w",
    "mrp": 128.0
  },
  {
    "name": "Clocip-L Cream 15gm",
    "company": "Cipla",
    "salt": "Luliconazole 1% w/w",
    "mrp": 165.0
  },
  {
    "name": "Combiflam Tab 20's",
    "company": "Sanofi",
    "salt": "Ibuprofen 400mg + Paracetamol 325mg",
    "mrp": 46.2
  },
  {
    "name": "Corex-DX Syrup 100ml",
    "company": "Pfizer",
    "salt": "Dextromethorphan 10mg + Chlorpheniramine 4mg",
    "mrp": 148.0
  },
  {
    "name": "Cosart 50 Tab 15's",
    "company": "Cipla",
    "salt": "Losartan 50mg",
    "mrp": 118.0
  },
  {
    "name": "Cremaffin Plus Syrup 200ml",
    "company": "Abbott",
    "salt": "Liquid Paraffin + Milk of Magnesia + Sodium Picosulfate",
    "mrp": 248.0
  },
  {
    "name": "Cyclopam Tab 10's",
    "company": "Indoco",
    "salt": "Dicyclomine 20mg + Paracetamol 500mg",
    "mrp": 58.0
  },
  {
    "name": "D3 Must 60K Cap 4's",
    "company": "Mankind",
    "salt": "Cholecalciferol 60000 IU",
    "mrp": 138.0
  },
  {
    "name": "Deriphyllin Retard 150 Tab 30's",
    "company": "Zydus",
    "salt": "Etofylline 115mg + Theophylline 35mg",
    "mrp": 36.8
  },
  {
    "name": "Dexorange Syrup 200ml",
    "company": "Franco-Indian",
    "salt": "Ferric Ammonium Citrate + Cyanocobalamin + Folic Acid",
    "mrp": 168.0
  },
  {
    "name": "Digene Gel Mint 200ml",
    "company": "Abbott",
    "salt": "Magnesium Hydroxide + Simethicone + Aluminium Hydroxide",
    "mrp": 156.0
  },
  {
    "name": "Dolo 650 Tab 15's",
    "company": "Micro Labs",
    "salt": "Paracetamol 650mg",
    "mrp": 33.76
  },
  {
    "name": "Dolonex DT 20 Tab 15's",
    "company": "Pfizer",
    "salt": "Piroxicam 20mg",
    "mrp": 242.0
  },
  {
    "name": "Domstal Tab 10's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Domperidone 10mg",
    "mrp": 32.5
  },
  {
    "name": "Drotin-DS Tab 15's",
    "company": "Walter Bushnell",
    "salt": "Drotaverine 80mg",
    "mrp": 218.0
  },
  {
    "name": "Drotin-M Tab 10's",
    "company": "Walter Bushnell",
    "salt": "Drotaverine 80mg + Mefenamic Acid 250mg",
    "mrp": 154.0
  },
  {
    "name": "Duphaston 10mg Tab 10's",
    "company": "Abbott",
    "salt": "Dydrogesterone 10mg",
    "mrp": 785.0
  },
  {
    "name": "D\u51b7 Total / D-Cold Total Tab 10's",
    "company": "Reckitt",
    "salt": "Paracetamol 500mg + Phenylephrine 10mg + Caffeine 30mg",
    "mrp": 52.0
  },
  {
    "name": "Easi Breathe Softgel Cap 10's",
    "company": "Cipla",
    "salt": "Camphor + Chlorothymol + Eucalyptol + Menthol + Terpineol",
    "mrp": 68.0
  },
  {
    "name": "Easylax-L Oral Solution 200ml",
    "company": "Cipla",
    "salt": "Lactulose 10gm/15ml",
    "mrp": 245.0
  },
  {
    "name": "Ecosprin 75 Tab 14's",
    "company": "USV",
    "salt": "Aspirin 75mg",
    "mrp": 5.49
  },
  {
    "name": "Ecosprin AV 75/10 Cap 15's",
    "company": "USV",
    "salt": "Aspirin 75mg + Atorvastatin 10mg",
    "mrp": 98.0
  },
  {
    "name": "Electral Powder 21.8gm",
    "company": "FDC",
    "salt": "ORS WHO Formula",
    "mrp": 22.85
  },
  {
    "name": "Enterogermina Suspension 5ml",
    "company": "Sanofi",
    "salt": "Bacillus Clausii Spores 2 Billion",
    "mrp": 64.0
  },
  {
    "name": "Evinal-400 MG Cap 10's",
    "company": "Alembic",
    "salt": "Vitamin E (Tocopheryl Acetate) 400mg",
    "mrp": 42.0
  },
  {
    "name": "Evion 400 Cap 10's",
    "company": "Procter & Gamble",
    "salt": "Vitamin E 400mg",
    "mrp": 41.2
  },
  {
    "name": "Febrex Plus Tab 15's",
    "company": "Indoco",
    "salt": "Paracetamol 500mg + Phenylephrine 10mg + Chlorpheniramine 2mg",
    "mrp": 92.0
  },
  {
    "name": "Fefol-Z Cap 15's",
    "company": "GSK",
    "salt": "Carbonyl Iron + Folic Acid + Zinc",
    "mrp": 96.0
  },
  {
    "name": "Flomore Nasal Spray 10ml",
    "company": "Cipla",
    "salt": "Fluticasone Propionate 50mcg",
    "mrp": 365.0
  },
  {
    "name": "Foracne Gel 20gm",
    "company": "Cipla",
    "salt": "Clindamycin 1% + Nicotinamide 4%",
    "mrp": 148.0
  },
  {
    "name": "Foracort 200 Inhaler",
    "company": "Cipla",
    "salt": "Formoterol 6mcg + Budesonide 200mcg",
    "mrp": 412.0
  },
  {
    "name": "Fourderm Cream 20gm",
    "company": "Cipla",
    "salt": "Chlorhexidine + Clobetasol + Miconazole + Neomycin",
    "mrp": 118.0
  },
  {
    "name": "Fourderm-RF Cream 15gm",
    "company": "Cipla",
    "salt": "Beclomethasone + Clotrimazole + Neomycin",
    "mrp": 92.0
  },
  {
    "name": "Fungicip 150 Tab 1's",
    "company": "Cipla",
    "salt": "Fluconazole 150mg",
    "mrp": 14.5
  },
  {
    "name": "Galvus Met 50/500 Tab 15's",
    "company": "Novartis",
    "salt": "Vildagliptin 50mg + Metformin 500mg",
    "mrp": 325.0
  },
  {
    "name": "Gelusil MPS Liquid 200ml",
    "company": "Pfizer",
    "salt": "Aluminium Hydroxide + Magnesium Hydroxide + Simethicone",
    "mrp": 148.0
  },
  {
    "name": "Gemcal Cap 15's",
    "company": "Alkem Laboratories",
    "salt": "Calcitriol + Calcium Carbonate + Zinc",
    "mrp": 348.0
  },
  {
    "name": "Glycomet-GP 1 Tab 15's",
    "company": "USV",
    "salt": "Glimepiride 1mg + Metformin 500mg",
    "mrp": 162.0
  },
  {
    "name": "Glycomet-GP 2 Tab 15's",
    "company": "USV",
    "salt": "Glimepiride 2mg + Metformin 500mg",
    "mrp": 218.0
  },
  {
    "name": "Grilinctus Syrup 100ml",
    "company": "Franco-Indian",
    "salt": "Dextromethorphan + Chlorpheniramine + Guaifenesin + Ammonium Chloride",
    "mrp": 134.0
  },
  {
    "name": "Hipres 50 Tab 14's",
    "company": "Cipla",
    "salt": "Atenolol 50mg",
    "mrp": 34.0
  },
  {
    "name": "Ibugesic Plus Tab 20's",
    "company": "Cipla",
    "salt": "Ibuprofen 400mg + Paracetamol 325mg",
    "mrp": 44.0
  },
  {
    "name": "Itracip 100 Cap 10's",
    "company": "Cipla",
    "salt": "Itraconazole 100mg",
    "mrp": 168.0
  },
  {
    "name": "Itracip 200 Cap 10's",
    "company": "Cipla",
    "salt": "Itraconazole 200mg",
    "mrp": 295.0
  },
  {
    "name": "Janumet 50/500 Tab 15's",
    "company": "MSD",
    "salt": "Sitagliptin 50mg + Metformin 500mg",
    "mrp": 345.0
  },
  {
    "name": "Junior Lanzol 15mg Tab 10's",
    "company": "Cipla",
    "salt": "Lansoprazole 15mg DT",
    "mrp": 88.0
  },
  {
    "name": "Ketoconazole Shampoo 100ml",
    "company": "Cipla",
    "salt": "Ketoconazole 2% w/v",
    "mrp": 240.0
  },
  {
    "name": "L-Cin 500 Tab 10's",
    "company": "Lupin",
    "salt": "Levofloxacin 500mg",
    "mrp": 98.0
  },
  {
    "name": "L-Quin 500 Tab 10's",
    "company": "Cipla",
    "salt": "Levofloxacin 500mg",
    "mrp": 96.0
  },
  {
    "name": "Lactifiber Granules 180gm",
    "company": "Sun Pharma",
    "salt": "Lactitol + Ispaghula Husk",
    "mrp": 318.0
  },
  {
    "name": "Levipil 500 Tab 10's",
    "company": "Sun Pharma",
    "salt": "Levetiracetam 500mg",
    "mrp": 148.0
  },
  {
    "name": "Levocet Tab 10's",
    "company": "Hetero",
    "salt": "Levocetirizine 5mg",
    "mrp": 62.0
  },
  {
    "name": "Limcee 500mg Chewable Tab 15's",
    "company": "Abbott",
    "salt": "Vitamin C (Ascorbic Acid) 500mg",
    "mrp": 24.7
  },
  {
    "name": "Lipvas 10 Tab 15's",
    "company": "Cipla",
    "salt": "Atorvastatin 10mg",
    "mrp": 96.0
  },
  {
    "name": "Lipvas 20 Tab 15's",
    "company": "Cipla",
    "salt": "Atorvastatin 20mg",
    "mrp": 218.0
  },
  {
    "name": "Liv.52 DS Tab 60's",
    "company": "Himalaya",
    "salt": "Herbal Hepatoprotective Formulation",
    "mrp": 210.0
  },
  {
    "name": "Liv.52 Syrup 200ml",
    "company": "Himalaya",
    "salt": "Herbal Liver Tonic",
    "mrp": 165.0
  },
  {
    "name": "Lulitec Cream 30gm",
    "company": "Cipla",
    "salt": "Luliconazole 1% w/w",
    "mrp": 265.0
  },
  {
    "name": "Maxispas Tab 10's",
    "company": "Cipla",
    "salt": "Drotaverine 80mg + Mefenamic Acid 250mg",
    "mrp": 138.0
  },
  {
    "name": "Mecovit Plus Cap 10's",
    "company": "Alembic",
    "salt": "Methylcobalamin + Alpha Lipoic Acid + Folic Acid + Pyridoxine",
    "mrp": 165.0
  },
  {
    "name": "Meftal-P Suspension 60ml",
    "company": "Blue Cross",
    "salt": "Mefenamic Acid 100mg/5ml",
    "mrp": 46.5
  },
  {
    "name": "Meftal-Spas Tab 10's",
    "company": "Blue Cross",
    "salt": "Mefenamic Acid 250mg + Dicyclomine 10mg",
    "mrp": 54.0
  },
  {
    "name": "Meganeuron OD Plus Cap 10's",
    "company": "Aristo",
    "salt": "Methylcobalamin 1500mcg + Alpha Lipoic Acid + Vitamins",
    "mrp": 178.0
  },
  {
    "name": "Metrogyl 400 Tab 15's",
    "company": "JB Chemicals",
    "salt": "Metronidazole 400mg",
    "mrp": 24.8
  },
  {
    "name": "Microdox-LBX Cap 10's",
    "company": "Micro Labs",
    "salt": "Doxycycline 100mg + Lactic Acid Bacillus",
    "mrp": 98.0
  },
  {
    "name": "Montair-LC Tab 15's",
    "company": "Cipla",
    "salt": "Montelukast 10mg + Levocetirizine 5mg",
    "mrp": 324.0
  },
  {
    "name": "Montas-L Tab 10's",
    "company": "Intas Pharmaceuticals",
    "salt": "Levocetirizine 5mg + Montelukast 10mg",
    "mrp": 183.28
  },
  {
    "name": "Montek-LC Tab 10's",
    "company": "Sun Pharma",
    "salt": "Montelukast 10mg + Levocetirizine 5mg",
    "mrp": 216.0
  },
  {
    "name": "Moxikind-CV 625 Tab 10's",
    "company": "Mankind",
    "salt": "Amoxycillin 500mg + Clavulanic Acid 125mg",
    "mrp": 204.5
  },
  {
    "name": "Mucaine Gel Mint 200ml",
    "company": "Pfizer",
    "salt": "Oxetacaine + Aluminium Hydroxide + Magnesium Hydroxide",
    "mrp": 228.0
  },
  {
    "name": "Mupicip Ointment 5gm",
    "company": "Cipla",
    "salt": "Mupirocin 2% w/w",
    "mrp": 124.0
  },
  {
    "name": "Naselin Nasal Spray 10ml",
    "company": "Cipla",
    "salt": "Oxymetazoline 0.05% w/v",
    "mrp": 96.0
  },
  {
    "name": "Nasivion Adult Nasal Drops 10ml",
    "company": "Procter & Gamble",
    "salt": "Oxymetazoline 0.05% w/v",
    "mrp": 102.0
  },
  {
    "name": "Neosporin Powder 10gm",
    "company": "GSK",
    "salt": "Neomycin + Polymyxin B + Bacitracin Zinc",
    "mrp": 98.0
  },
  {
    "name": "Neurobion Forte Tab 30's",
    "company": "Procter & Gamble",
    "salt": "Vitamin B1 + B2 + B3 + B5 + B6 + B12",
    "mrp": 41.7
  },
  {
    "name": "Nexpro RD 40 Cap 15's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Esomeprazole 40mg + Domperidone 30mg SR",
    "mrp": 248.0
  },
  {
    "name": "Nicip Plus Tab 15's",
    "company": "Cipla",
    "salt": "Nimesulide 100mg + Paracetamol 325mg",
    "mrp": 86.0
  },
  {
    "name": "Nise Tab 15's",
    "company": "Dr Reddy's",
    "salt": "Nimesulide 100mg",
    "mrp": 112.0
  },
  {
    "name": "Norflox-TZ Tab 10's",
    "company": "Cipla",
    "salt": "Norfloxacin 400mg + Tinidazole 600mg",
    "mrp": 118.0
  },
  {
    "name": "Novamox 500 Cap 15's",
    "company": "Cipla",
    "salt": "Amoxycillin 500mg",
    "mrp": 116.0
  },
  {
    "name": "Nurokind-LC Tab 15's",
    "company": "Mankind",
    "salt": "Methylcobalamin + L-Carnitine + Folic Acid",
    "mrp": 238.0
  },
  {
    "name": "O2 Tab 10's",
    "company": "Medley",
    "salt": "Ofloxacin 200mg + Ornidazole 500mg",
    "mrp": 168.0
  },
  {
    "name": "Oflox 200 Tab 10's",
    "company": "Cipla",
    "salt": "Ofloxacin 200mg",
    "mrp": 86.0
  },
  {
    "name": "Oflox-OZ Tab 10's",
    "company": "Cipla",
    "salt": "Ofloxacin 200mg + Ornidazole 500mg",
    "mrp": 154.0
  },
  {
    "name": "Ofloxibact Eye Drop 10ml",
    "company": "Cipla",
    "salt": "Ofloxacin 0.3% w/v",
    "mrp": 48.0
  },
  {
    "name": "Okacet Tab 10's",
    "company": "Cipla",
    "salt": "Cetirizine 10mg",
    "mrp": 21.85
  },
  {
    "name": "Omee Cap 20's",
    "company": "Alkem Laboratories",
    "salt": "Omeprazole 20mg",
    "mrp": 61.74
  },
  {
    "name": "Omee-D Cap 15's",
    "company": "Alkem Laboratories",
    "salt": "Omeprazole 20mg + Domperidone 10mg",
    "mrp": 148.0
  },
  {
    "name": "Omnigel 30gm",
    "company": "Cipla",
    "salt": "Diclofenac Diethylamine + Linseed Oil + Methyl Salicylate + Menthol",
    "mrp": 138.0
  },
  {
    "name": "Ondem 4mg Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Ondansetron 4mg",
    "mrp": 54.5
  },
  {
    "name": "Orasore Mouth Ulcer Gel 12gm",
    "company": "Wings Pharma",
    "salt": "Choline Salicylate 8.7% w/w + Lignocaine HCl 2.0% w/w",
    "mrp": 85.0
  },
  {
    "name": "Otrivin Oxy Adult Nasal Spray 10ml",
    "company": "Haleon",
    "salt": "Oxymetazoline 0.05% w/v",
    "mrp": 106.0
  },
  {
    "name": "P 40 DSR Cap 10's",
    "company": "Alkem Laboratories",
    "salt": "Pantoprazole 40mg + Domperidone 30mg SR",
    "mrp": 128.0
  },
  {
    "name": "P 40 Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Pantoprazole 40mg",
    "mrp": 98.0
  },
  {
    "name": "Pan 40 Tab 15's",
    "company": "Alkem Laboratories",
    "salt": "Pantoprazole 40mg",
    "mrp": 170.0
  },
  {
    "name": "Pan-D Cap 15's",
    "company": "Alkem Laboratories",
    "salt": "Pantoprazole 40mg + Domperidone 30mg SR",
    "mrp": 218.0
  },
  {
    "name": "Pantocid 40 Tab 15's",
    "company": "Sun Pharma",
    "salt": "Pantoprazole 40mg",
    "mrp": 172.0
  },
  {
    "name": "Pantocid DSR Cap 15's",
    "company": "Sun Pharma",
    "salt": "Pantoprazole 40mg + Domperidone 30mg SR",
    "mrp": 224.0
  },
  {
    "name": "Pantosec 40 Tab 10's",
    "company": "Cipla",
    "salt": "Pantoprazole 40mg",
    "mrp": 134.0
  },
  {
    "name": "Pantosec-DSR Cap 15's",
    "company": "Cipla",
    "salt": "Pantoprazole 40mg + Domperidone 30mg SR",
    "mrp": 214.0
  },
  {
    "name": "Paracip 500 Tab 15's",
    "company": "Cipla",
    "salt": "Paracetamol 500mg",
    "mrp": 15.8
  },
  {
    "name": "Paracip 650 Tab 15's",
    "company": "Cipla",
    "salt": "Paracetamol 650mg",
    "mrp": 33.7
  },
  {
    "name": "Perinorm 10mg Tab 10's",
    "company": "Ipca",
    "salt": "Metoclopramide 10mg",
    "mrp": 16.5
  },
  {
    "name": "Phensedyl Cough Linctus 100ml",
    "company": "Abbott",
    "salt": "Codeine Phosphate + Chlorpheniramine Maleate",
    "mrp": 158.0
  },
  {
    "name": "Pudin Hara Pearls 10's",
    "company": "Dabur",
    "salt": "Pudina Satva (Mentha Oil)",
    "mrp": 28.0
  },
  {
    "name": "Rablet-D Cap 15's",
    "company": "Lupin",
    "salt": "Rabeprazole 20mg + Domperidone 30mg SR",
    "mrp": 238.0
  },
  {
    "name": "Rantac 150 Tab 30's",
    "company": "JB Chemicals",
    "salt": "Ranitidine 150mg",
    "mrp": 45.6
  },
  {
    "name": "Razo-D Cap 15's",
    "company": "Dr Reddy's",
    "salt": "Rabeprazole 20mg + Domperidone 30mg SR",
    "mrp": 246.0
  },
  {
    "name": "Refresh Tears Eye Drops 10ml",
    "company": "Allergan",
    "salt": "Carboxymethylcellulose 0.5% w/v",
    "mrp": 164.0
  },
  {
    "name": "Revital H Cap 30's",
    "company": "Sun Pharma",
    "salt": "Ginseng + Multivitamins + Multiminerals",
    "mrp": 330.0
  },
  {
    "name": "Roko Cap 10's",
    "company": "Cipla",
    "salt": "Loperamide 2mg",
    "mrp": 26.5
  },
  {
    "name": "Rosuvas 10 Tab 15's",
    "company": "Sun Pharma",
    "salt": "Rosuvastatin 10mg",
    "mrp": 258.0
  },
  {
    "name": "Saridon Tab 10's",
    "company": "Bayer",
    "salt": "Propyphenazone 150mg + Paracetamol 250mg + Caffeine 50mg",
    "mrp": 46.0
  },
  {
    "name": "Septran DS Tab 10's",
    "company": "GSK",
    "salt": "Sulfamethoxazole 800mg + Trimethoprim 160mg",
    "mrp": 32.4
  },
  {
    "name": "Shelcal 500 Tab 15's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Calcium Carbonate 1250mg + Vitamin D3 250 IU",
    "mrp": 144.3
  },
  {
    "name": "Shelcal HD Tab 15's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Calcium Carbonate 1250mg + Vitamin D3 500 IU",
    "mrp": 168.0
  },
  {
    "name": "Shelcal XT Tab 15's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Calcium + Vitamin D3 + Methylcobalamin + L-Methylfolate",
    "mrp": 425.0
  },
  {
    "name": "Sinarest New Tab 15's",
    "company": "Centaur",
    "salt": "Paracetamol 500mg + Phenylephrine 10mg + Chlorpheniramine 2mg",
    "mrp": 112.0
  },
  {
    "name": "Soframycin Skin Cream 30gm",
    "company": "Sanofi",
    "salt": "Framycetin Sulphate 1% w/w",
    "mrp": 62.5
  },
  {
    "name": "Sporlac-DS Tab 15's",
    "company": "Sanzyme",
    "salt": "Lactic Acid Bacillus 120 Million Spores",
    "mrp": 98.0
  },
  {
    "name": "Stamlo 5 Tab 15's",
    "company": "Dr Reddy's",
    "salt": "Amlodipine 5mg",
    "mrp": 148.0
  },
  {
    "name": "Sucrafil Suspension 200ml",
    "company": "Fourrts",
    "salt": "Sucralfate 1gm/10ml",
    "mrp": 218.0
  },
  {
    "name": "Sumo Tab 15's",
    "company": "Alkem Laboratories",
    "salt": "Nimesulide 100mg + Paracetamol 325mg",
    "mrp": 134.0
  },
  {
    "name": "Supradyn Daily Tab 15's",
    "company": "Bayer",
    "salt": "Multivitamins + Multiminerals + Trace Elements",
    "mrp": 60.4
  },
  {
    "name": "Taxim-O 200 Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Cefixime 200mg",
    "mrp": 124.0
  },
  {
    "name": "Taxim-O CV 200 Tab 10's",
    "company": "Alkem Laboratories",
    "salt": "Cefixime 200mg + Clavulanic Acid 125mg",
    "mrp": 288.0
  },
  {
    "name": "Telkonol-AM Tab 10's",
    "company": "Knoll Healthcare",
    "salt": "Telmisartan 40mg + Amlodipine 5mg",
    "mrp": 89.0
  },
  {
    "name": "Telma 40 Tab 15's",
    "company": "Glenmark",
    "salt": "Telmisartan 40mg",
    "mrp": 248.0
  },
  {
    "name": "Telma-AM Tab 15's",
    "company": "Glenmark",
    "salt": "Telmisartan 40mg + Amlodipine 5mg",
    "mrp": 318.0
  },
  {
    "name": "Telma-H Tab 15's",
    "company": "Glenmark",
    "salt": "Telmisartan 40mg + Hydrochlorothiazide 12.5mg",
    "mrp": 292.0
  },
  {
    "name": "Telmikind 40 Tab 10's",
    "company": "Mankind",
    "salt": "Telmisartan 40mg",
    "mrp": 76.0
  },
  {
    "name": "Telmikind-AM Tab 10's",
    "company": "Mankind",
    "salt": "Telmisartan 40mg + Amlodipine 5mg",
    "mrp": 118.0
  },
  {
    "name": "Tenovate Cream 30gm",
    "company": "GSK",
    "salt": "Clobetasol Propionate 0.05% w/w",
    "mrp": 114.0
  },
  {
    "name": "Thyronorm 50mcg Tab 120's",
    "company": "Abbott",
    "salt": "Levothyroxine 50mcg",
    "mrp": 198.0
  },
  {
    "name": "Torex Cough Syrup 100ml",
    "company": "Torque",
    "salt": "Diphenhydramine + Terpin Hydrate + Ammonium Chloride",
    "mrp": 118.0
  },
  {
    "name": "TusQ-DX Cough Syrup 100ml",
    "company": "Blue Cross",
    "salt": "Dextromethorphan + Chlorpheniramine + Phenylephrine",
    "mrp": 108.0
  },
  {
    "name": "Udiliv 300 Tab 15's",
    "company": "Abbott",
    "salt": "Ursodeoxycholic Acid 300mg",
    "mrp": 648.0
  },
  {
    "name": "Udimarin Forte Tab 10's",
    "company": "Abbott",
    "salt": "Ursodeoxycholic Acid 300mg + Silymarin 140mg",
    "mrp": 465.0
  },
  {
    "name": "Ultracet Tab 15's",
    "company": "Janssen",
    "salt": "Tramadol 37.5mg + Paracetamol 325mg",
    "mrp": 254.0
  },
  {
    "name": "Unienzyme Tab 15's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Fungal Diastase + Papain + Activated Charcoal",
    "mrp": 86.0
  },
  {
    "name": "Urispas Tab 15's",
    "company": "Walter Bushnell",
    "salt": "Flavoxate 200mg",
    "mrp": 368.0
  },
  {
    "name": "Veloz-D Cap 15's",
    "company": "Torrent Pharmaceuticals",
    "salt": "Rabeprazole 20mg + Domperidone 30mg SR",
    "mrp": 244.0
  },
  {
    "name": "Vertin 16 Tab 15's",
    "company": "Abbott",
    "salt": "Betahistine 16mg",
    "mrp": 362.0
  },
  {
    "name": "Vizylac Cap 15's",
    "company": "Unichem",
    "salt": "Lactic Acid Bacillus 120 Million Spores",
    "mrp": 84.0
  },
  {
    "name": "Volini Gel 30gm",
    "company": "Sun Pharma",
    "salt": "Diclofenac Diethylamine + Methyl Salicylate + Menthol + Linseed Oil",
    "mrp": 135.0
  },
  {
    "name": "Vomikind-MD 4 Tab 10's",
    "company": "Mankind",
    "salt": "Ondansetron 4mg Mouth Dissolving",
    "mrp": 52.0
  },
  {
    "name": "Voveran SR 100 Tab 15's",
    "company": "Novartis",
    "salt": "Diclofenac Sodium 100mg SR",
    "mrp": 212.0
  },
  {
    "name": "Wikoryl Tab 10's",
    "company": "Alembic",
    "salt": "Paracetamol 500mg + Phenylephrine 10mg + Chlorpheniramine 2mg",
    "mrp": 62.0
  },
  {
    "name": "Wysolone 10mg Tab 15's",
    "company": "Pfizer",
    "salt": "Prednisolone 10mg",
    "mrp": 31.8
  },
  {
    "name": "Xone 1gm Injection",
    "company": "Alkem Laboratories",
    "salt": "Ceftriaxone 1000mg",
    "mrp": 64.5
  },
  {
    "name": "Zedex Cough Syrup 100ml",
    "company": "Wockhardt",
    "salt": "Dextromethorphan + Chlorpheniramine + Ammonium Chloride",
    "mrp": 146.0
  },
  {
    "name": "Zerodol-P Tab 10's",
    "company": "Ipca",
    "salt": "Aceclofenac 100mg + Paracetamol 325mg",
    "mrp": 66.5
  },
  {
    "name": "Zerodol-SP Tab 10's",
    "company": "Ipca",
    "salt": "Aceclofenac 100mg + Paracetamol 325mg + Serratiopeptidase 15mg",
    "mrp": 124.0
  },
  {
    "name": "Zifi 200 Tab 10's",
    "company": "FDC",
    "salt": "Cefixime 200mg",
    "mrp": 109.5
  },
  {
    "name": "Zifi-CV 200 Tab 10's",
    "company": "FDC",
    "salt": "Cefixime 200mg + Clavulanic Acid 125mg",
    "mrp": 268.0
  },
  {
    "name": "Zincovit Tab 15's",
    "company": "Apex",
    "salt": "Multivitamins + Multiminerals + Grape Seed Extract",
    "mrp": 110.0
  },
  {
    "name": "Zinetac 150 Tab 30's",
    "company": "GSK",
    "salt": "Ranitidine 150mg",
    "mrp": 46.2
  },
  {
    "name": "Zoryl-M 1 Tab 20's",
    "company": "Intas Pharmaceuticals",
    "salt": "Glimepiride 1mg + Metformin 500mg",
    "mrp": 216.0
  },
  {
    "name": "Zoryl-M 2 Tab 20's",
    "company": "Intas Pharmaceuticals",
    "salt": "Glimepiride 2mg + Metformin 500mg",
    "mrp": 288.0
  },
  {
    "name": "Zyloric 100 Tab 30's",
    "company": "GSK",
    "salt": "Allopurinol 100mg",
    "mrp": 68.0
  },
  {
    "name": "Zyncet Tab 10's",
    "company": "Unichem",
    "salt": "Cetirizine 10mg",
    "mrp": 21.85
  }
];

const encryptedPtrVault = {
  "salt": "BRWsnvBFa5yEqUNnHS+KHQ==",
  "iv": "htAcx5aRPTfDKR6o3G+ajw==",
  "ciphertext": "c3YgD+qEXEvkyBDjDnXV8i7Luczbx0ayOHxwlr96Eb4OkPLpxbFiGxLLuM38OnrMA5qjg1vbUYAU3oX1UxIo3ASDKNKODcN0GQNQFvVHmcJ8t2nlA43py0dnKai7JLh2RgJ72aftKBNQQtk7Pi9RmVX5HWoo/2tN+q7+eMhAJ7VDa1WzXognHsuXe5Acl8q9Vaz3oBOBuwPlObWy52NTAaa5PpZyyzcrHz3cszUo7cYxU+u2huQPV9N4SWTSTMiZPJTmg8QFWVU+WtG3RUoK3bEZWsa6RPZJfq02coqze3jPEqNrIsyK32Qn25/LHSqtzz7XZb/sYFvFU2LkS37yDxDMojqEWC5vjmO4s/Cl5H2rdnNEDXMEHdlBJjoPwgJHC5qYmmo+mGZVweb/s8D12t2HT/BC7MxMD6MH0sONADPW2Tu0SBMDL2SgYt1Y1lDYJ9E9rUiSV0LDBonN6bYHO/+y26JXh0M3HClg87/GSAvQL8ixr+XdgOTHHxnIs/FSubdzUt6ACCFM84SgglNiIs0vcAjmK/y4Y3exeK8wlhx92T9TrBEFIae4E+OUz9doBWVylTaVQ0uz+nJLnxDLLe9OMU9XLkQ87k53hFlcm6sz2BWCZaCjlkBgiM6khq6rZTuy8e0N/f5moau+1OdRdLdAzwSP+2pFKK4818v0/8VrOxVWNsYEWHsrdece0YmxYHMNKGEAlISPQANZJC3cT83IC7YDteyL+RjyQUG/V+NG1wfPeLcItmz/7s7yN1ajwEMPt9fPHLiwWqku3ceYudJeDHI3gcCGkJn5y8eaLHTFeTvcgDJsYK+1jRoSH83dpDI1tE5OkZcz9hbXAjfxT2vKBUbzCuRGAUhrT76ALlohVnG5SeMJDAcVGhbS8NQnqI7D58g/0V0bTFtrkB53D5J7UYNTlaxioM5c7bO+L7igI6Wby1UCJbEj6D4O2T4QNOMu9Cn8MzN9/lk8iWfSqZwDyAutXJgv6KAi/q4PbzVx9qLNB1tpvEavcfG2PxqS9om+kGHd3rYzRogjmYtChp38wutEmsBcoJ6JXtkP7qli+poV7ULqDeYZi+8/v8rLQWAwIG6WHkadPy7Ul+pEGbDUjbj9TpXz3p4SsV3B0+4iUlp0GFjcwH6BcLIvaFy6beYwysDDLQGmSkauHLiKVMFZXTFsKv7zIQFWFj6cSQSDpJesaXKgmHm1FtZ78FzBt1SwU7wWVWhv0AgE0SsvX36WKP0Hy9GjNN8IYDXPQ3/UKLug3kyzOKv+5UxFYlrIPdBkR4GKyaps2UnNOo4VT+62Jp95MQoRxQXuH6tvhUo1OdV5lfEmDqRRz+6R+806bbFzJK8oXUgt6LQ01RKNDs2TDw9P8IIVZOvVeay+cKTu3pbLT2LxFg4Lzyo0xMCsoq0cGkXVdpHxmLG6Zb1p8y+YI9z0Rf2hnkU2E0tFn4REkEdbu2VpsrV/kcx6IYfX29NDgJigsVVhS4WDPZ39HkfuWLtlFHij7Wg7VPawoMDqz62RdqoI89k7WirQqliPWq/8aIuz57viuxJtdIba0FTEgDRZNv4HWomph1pYSSEBGJfsO/goeq7SYjPIkH875fqcNQjGulQ+zBc0157HIMHJ2VNr81OTsM6suwvjFCFE30m1oZNeTIvJG5BmvKF7MFZ+1sq1RLFxBS8Amcvx/6i+Z7exM8d8BPaAyaWKPAc7Z6TUbM+SX6a4lyEQWYngyKlT/ZomMbOiy4/w4WYZDI000/CJQrvWzDm1pMVhwCVB8nrWFXcKEWSvIw1+zLnZxV3y0TQvxVKbIuQzkzeCi/JcYLetF5dgaZiwI00Ut54=",
  "mac": "M3HVZubw/lkGeOia3nboIJo/3m5iHL9iVixe9Gt6NJM=",
  "iterations": 100000
};
