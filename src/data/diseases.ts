export interface Disease {
  id: string;
  name: string;
  description: string;
  riskLevel: "High" | "Medium" | "Low";
  percentile: number;
  riskLoci: number;
  genes: string[];
  prsMethodology: string;
  causesIntro: string;
  causesDetail: string[];
  nonGeneticRiskFactors: string[];
  symptomsIntro: string;
  symptoms: string[];
  symptomsNote: string;
  preventionIntro: string;
  prevention: string[];
  technicalReport: string;
  bibliography: string[];
  studyLimitations: string[];
  comingSoon?: boolean;
}

export const diseases: Disease[] = [
  {
    id: "myocardial-infarction",
    name: "Myocardial Infarction",
    description:
      "It consists of the death of heart tissue (myocardium) due to the obstruction, for various reasons, of the coronary arteries that supply it with oxygen. Currently, the age-standardized incidence is estimated at 276 cases per 100,000 individuals, making it the leading cause of death and disability in the general population.",
    riskLevel: "High",
    percentile: 99.5,
    riskLoci: 89,
    genes: [
      "ABO", "AHDC1", "APOE", "ARHGAP42", "ATP2B1", "BMP1", "CARF", "CDKN2B",
      "CELSR2", "CELSR3", "COL4A1", "COL4A2", "CXCL12", "CYP17A1", "DAB2IP",
      "DDI1", "DHX36", "DMPK", "EDNRA", "FCHO1", "FES", "FGF5", "FHL5", "FN1",
      "GID4", "GPSM1", "GUCY1A1", "HHIPL1", "HIC1", "HNF1A", "IGF2BP1",
      "IL1F10", "IL6R", "IRS1", "JCAD", "KCNE2", "KCNK5", "KLF4", "LDLR",
      "LIPA", "LPA", "LPL", "MAT2A", "MIA3", "MORF4L1", "MRAS", "MSL2",
      "N4BP2L2", "NOS3", "NR2C2", "PARP12", "PCSK9", "PDE1A", "PDE3A",
      "PDLIM5", "PHACTR1", "PLG", "PLPP3", "RASGEF1B", "RPP25", "SCARB1",
      "SH2B3", "SHISA4", "SLC22A3", "SLC44A3", "SMAD3", "SMAD7", "SMUG1",
      "SPECC1L", "TCF21", "TDRKH", "TGFB1", "TMEM91", "TNS1", "TRIB1",
      "TTC32", "TWIST1", "UMPS", "ZC3HC1", "ZFP36L2", "ZHX3", "ZNF32",
      "ZNF652", "ZNF831",
    ],
    prsMethodology:
      "These results have been obtained by Polygenic Risk Score (PRS) analysis. From your genetic data obtained in the test, the potential number of variants that can be analyzed is increased to more than 13 million in order to increase the precision of the results, and therefore of the estimation of vulnerability by the technical/statistical imputation procedure. Based on published GWAS (Genome-Wide Association Studies) that assess the individual contribution to the risk of developing a certain condition of each biomarker, a final PRS value resulting from the set of variants for which you are a carrier is established.",
    causesIntro:
      "The acute temporary occlusion of one or more coronary arteries that supply blood and nutrients to the heart can cause an acute myocardial infarction due to the lack of oxygen supply (ischemia). Depending on the affected area, cardiac function may be more or less compromised. This arterial occlusion can have different origins.",
    causesDetail: [
      "Most heart attacks are triggered by the rupture of cholesterol deposits or plaques on the walls of the arteries that progressively narrow their diameter, a process known as atherosclerosis. During a heart attack, a plaque can rupture, spilling cholesterol and other substances into the bloodstream, forming a clot at the rupture site that can block blood flow.",
      "This obstruction of the coronary arteries can also be caused by an air bubble (embolism) that becomes trapped in a coronary artery.",
      "Another triggering cause is a spasm or contraction of the coronary arteries that closes off blood flow to part of the heart muscle. Smoking or substance abuse can cause a potentially fatal spasm.",
      "A family history of myocardial infarction, especially at an early age of risk (before 55 or 65 years for men and women respectively), represents a relevant genetic factor for myocardial infarction. However, there are other factors that contribute to the appearance of one of these causes:",
    ],
    nonGeneticRiskFactors: [
      "Age. Men over 45 and women over 55.",
      "Smoking and long-term exposure to secondhand smoke.",
      "High blood pressure can damage the coronary arteries. When accompanied by obesity, high cholesterol, or diabetes, known as metabolic syndrome, the risk is even greater.",
      "High total cholesterol or LDL levels or triglycerides increase the risk of heart attack, while high HDL levels may reduce it.",
      "Obesity is associated with high blood cholesterol levels, high triglycerides, high blood pressure, and diabetes.",
      "Having type I or type II diabetes increases the risk of a heart attack.",
      "An inactive lifestyle contributes to high blood cholesterol levels, obesity, and even high blood pressure.",
      "Stress.",
      "The use of illegal stimulant drugs such as cocaine or amphetamines can cause a spasm of the coronary arteries.",
    ],
    symptomsIntro:
      "Not everyone who has a heart attack experiences the same symptoms or with the same severity, and some may have no symptoms at all. Additionally, while a heart attack can sometimes occur suddenly, it is often associated with warning signs and symptoms in the hours, days, or weeks beforehand. The following are the most common symptoms of a myocardial infarction:",
    symptoms: [
      "Pressure, fullness, tightness, severe pain, or discomfort in the center of the chest that lasts more than a few minutes and may extend to the shoulders, neck, arms, or jaw.",
      "Chest pain that worsens or does not improve with rest, and may be accompanied by sweating, cold and clammy skin, paleness, shortness of breath, nausea or vomiting, dizziness or fainting, unexplained weakness or fatigue, rapid or irregular pulse.",
    ],
    symptomsNote:
      "While chest pain is the main sign, it can be confused with other conditions such as indigestion, pleurisy, pneumonia, or heartburn.",
    preventionIntro:
      "Reducing or limiting risk factors can delay the onset of a myocardial infarction and reduce its severity if it occurs:",
    prevention: [
      "Quit smoking. Smoking damages and narrows blood vessels, increasing the risk of coronary heart disease. Avoid passive tobacco smoke exposure.",
      "Follow a diet low in fat, cholesterol, salt, and sugars, including fruits, vegetables, fish, and omega-3 fatty acids.",
      "Lose weight, exercise regularly, and maintain an active lifestyle.",
      "Limit alcohol intake.",
      "Avoid stress.",
      "Regularly monitor and prevent high blood pressure, elevated cholesterol levels, and diabetes.",
    ],
    technicalReport:
      "Myocardial infarction is a multifactorial pathology caused by a series of environmental and genetic factors, with an estimated heritability of around 10%. In the context of identifying the different genetic factors related to atherosclerosis and the formation of plaques and thrombi, a recent GWAS study analyzed these genetic components in more than 6,440,000 controls and 65,000 cases. As a result, 90 risk loci were identified, differentially predisposing to each of the causes associated with arterial obstruction leading to myocardial infarction.",
    bibliography: [
      "Shah ASV et al. Clinical burden, risk factor impact and outcomes following myocardial infarction and stroke: A 25-year individual patient level linkage study. Lancet Reg Health Eur. 2021;7:100141.",
      "Johns Hopkins Medicine Institute. Heart Attack [April 2022]",
      "Ojha N et al. Myocardial Infarction [April 2022]",
      "Hartiala JA et al. Genome-wide analysis identifies novel susceptibility loci for myocardial infarction. European Heart Journal. 2021 Mar;42(9):919-933.",
    ],
    studyLimitations: [
      "The presence of important environmental factors, as well as other genetic factors not analyzed in this study, can influence the phenotypic outcome of a given trait.",
      "The tellmeGen test is not diagnostic. Before making any decisions that may impact your health and/or if you experience any symptoms, you should consult your physician.",
    ],
  },
  {
    id: "colorectal-cancer",
    name: "Colorectal Cancer",
    description:
      "Colorectal cancer (CRC) encompasses malignant tumors arising from the epithelial lining of the colon and rectum. It originates most commonly from adenomatous polyps that undergo a stepwise accumulation of somatic mutations over years to decades. Globally, it is the third most commonly diagnosed cancer and the second leading cause of cancer-related death, with an age-standardized incidence estimated at approximately 19.5 cases per 100,000 individuals per year.",
    riskLevel: "High",
    percentile: 94,
    riskLoci: 89,
    genes: [
      "APC", "MUTYH", "MLH1", "MSH2", "MSH6", "PMS2", "EPCAM", "SMAD7",
      "BMP4", "GREM1", "TGFB1", "TP53", "PTEN", "STK11", "CDH1", "POLE",
      "POLD1", "NTHL1", "RNF43", "BMPR1A", "SMAD4", "PIK3CA", "KRAS",
      "BRAF", "GALNT12", "LAMC1", "RHPN2", "FZD1", "LAMA5", "PTPN12",
      "SMAD3", "FAM84A", "COLCA1",
    ],
    prsMethodology:
      "These results have been obtained by Polygenic Risk Score (PRS) analysis. From your genetic data obtained in the test, the potential number of variants that can be analyzed is increased to more than 13 million in order to increase the precision of the results, and therefore the estimation of vulnerability, by the technical/statistical imputation procedure. Based on published GWAS (Genome-Wide Association Studies) that assess the individual contribution to the risk of developing colorectal cancer of each biomarker, a final PRS value resulting from the set of variants for which you are a carrier is established.",
    causesIntro:
      "Colorectal cancer arises from the colonic or rectal mucosa through a well-characterized adenoma-carcinoma sequence, involving the progressive accumulation of mutations in key oncogenes and tumor suppressor genes. The canonical pathway involves APC inactivation leading to aberrant Wnt signaling, followed by mutations in KRAS, SMAD4/TGF-beta pathway components, and TP53. An alternative serrated pathway driven by BRAF mutations and CpG island methylator phenotype (CIMP) accounts for approximately 15–20% of sporadic CRCs. A third pathway involves defects in DNA mismatch repair (MMR), resulting in microsatellite instability (MSI-H), which underlies Lynch syndrome and approximately 15% of sporadic tumors.",
    causesDetail: [
      "A family history of colorectal cancer or advanced adenomas, especially in a first-degree relative diagnosed before age 60, constitutes a major genetic risk factor. Hereditary syndromes account for approximately 5–10% of all CRC cases.",
      "Lynch Syndrome (HNPCC): caused by germline mutations in MMR genes (MLH1, MSH2, MSH6, PMS2, EPCAM); lifetime CRC risk of 25–70%.",
      "Familial Adenomatous Polyposis (FAP): caused by germline APC mutations; near 100% lifetime risk if untreated.",
      "MUTYH-Associated Polyposis (MAP): caused by biallelic MUTYH mutations; moderate polyposis phenotype.",
      "Peutz-Jeghers Syndrome: caused by STK11 mutations; increased risk for CRC and extracolonic malignancies.",
      "Serrated Polyposis Syndrome: associated with RNF43 and GREM1 variants; elevated CRC risk.",
    ],
    nonGeneticRiskFactors: [
      "Age: Incidence rises sharply after age 45–50. The majority of CRC cases occur in individuals over 50, although rates in adults aged 20–49 are rising.",
      "Diet: High consumption of red and processed meat is associated with a 20–30% increased risk. Processed meat is classified as a Group 1 carcinogen by the IARC.",
      "Obesity and physical inactivity: Excess adiposity is associated with a 30–70% increased risk, mediated through insulin resistance, elevated IGF-1, and chronic inflammation.",
      "Alcohol consumption: More than 2 alcoholic drinks per day is associated with a dose-dependent increase in CRC risk (~21% per 2 drinks/day).",
      "Tobacco smoking: Long-term smokers face a 20–30% increased CRC risk, particularly for rectal and proximal colon cancers.",
      "Type 2 diabetes and insulin resistance: Diabetics have a 30% higher risk of developing CRC.",
      "Inflammatory Bowel Disease (IBD): Longstanding ulcerative colitis or Crohn's disease involving the colon carries cumulative CRC risk of 8–18% after 30 years.",
      "Prior colorectal polyps: History of advanced adenomas substantially elevates future CRC risk.",
      "Acromegaly and elevated IGF-1: Associated with a 3-fold increased CRC risk.",
    ],
    symptomsIntro:
      "Colorectal cancer is frequently asymptomatic in its early stages, which underscores the critical importance of regular screening in at-risk individuals. Symptoms typically emerge once the tumor has grown substantially or caused local complications. Clinical presentation varies depending on the anatomical location of the tumor:",
    symptoms: [
      "Right-Sided (Proximal) Colon: Occult or visible rectal bleeding with iron-deficiency anemia (fatigue, pallor, dyspnea).",
      "Right-Sided: Vague right lower quadrant abdominal pain or discomfort.",
      "Right-Sided: Palpable right abdominal mass in advanced disease.",
      "Right-Sided: Weight loss and cachexia in later stages.",
      "Left-Sided (Distal) Colon and Rectal: Change in bowel habits — alternating constipation and diarrhea, pencil-thin stools.",
      "Left-Sided: Bright red rectal bleeding or blood mixed with stool (hematochezia).",
      "Left-Sided: Sensation of incomplete bowel emptying (tenesmus) — particularly in rectal tumors.",
      "Left-Sided: Abdominal cramping, bloating, and signs of intestinal obstruction in advanced cases.",
      "General / Systemic: Unexplained and unintentional weight loss.",
      "General / Systemic: Persistent fatigue disproportionate to activity level.",
      "General / Systemic: Elevated carcinoembryonic antigen (CEA) — a biomarker used in monitoring, not diagnosis.",
      "General / Systemic: Signs of metastatic disease — jaundice, abdominal distension, or neurological symptoms.",
    ],
    symptomsNote:
      "Symptoms such as rectal bleeding and change in bowel habits can overlap with benign conditions including hemorrhoids, irritable bowel syndrome, and inflammatory bowel disease. Any persistent or unexplained colorectal symptoms should prompt medical evaluation including colonoscopy.",
    preventionIntro:
      "Colorectal cancer is one of the most preventable cancers through a combination of lifestyle modification, screening, and, in high-risk individuals, chemoprevention or prophylactic surgery:",
    prevention: [
      "Colonoscopy every 10 years starting at age 45, or earlier for high-risk individuals.",
      "Annual fecal immunochemical test (FIT) or fecal occult blood test (FOBT) as alternatives.",
      "CT colonography every 5 years as an alternative imaging modality.",
      "Stool DNA test (FIT-DNA) every 1–3 years as a non-invasive option.",
      "Adopt a diet high in dietary fiber — each 10 g/day increment is associated with a 10% reduction in CRC risk.",
      "Limit red meat to no more than 500 g per week and avoid processed meat.",
      "Maintain a healthy body weight (BMI 18.5–24.9 kg/m²).",
      "Engage in regular moderate-to-vigorous physical activity (at least 150 minutes per week).",
      "Limit alcohol to fewer than 2 standard drinks per day.",
      "Quit smoking — cessation reduces CRC risk progressively over time.",
      "Adequate calcium and vitamin D intake may modestly reduce CRC risk.",
      "Regular aspirin use (75–325 mg/day) is associated with a 20–40% reduction in CRC incidence.",
      "In FAP patients, prophylactic colectomy is the definitive preventive surgical intervention.",
      "Lynch syndrome carriers should undergo surveillance colonoscopy every 1–2 years starting at age 20–25.",
    ],
    technicalReport:
      "Colorectal cancer is a multifactorial pathology with an estimated heritability of approximately 35%. The largest CRC GWAS meta-analysis (GECCO/CCFR/CORECT consortia) analyzed data from over 125,478 CRC cases and 347,673 controls of European ancestry, identifying 141 independent CRC risk loci explaining approximately 9.9% of the familial relative risk. PRS models achieve AUC values of 0.63–0.66 for CRC prediction. Individuals in the top quintile of PRS have approximately 2.0–2.5-fold higher CRC risk compared to the middle quintile, and those in the top 1% have risks comparable to carriers of moderate-penetrance Mendelian variants.",
    bibliography: [
      "Sung H, et al. Global Cancer Statistics 2020: GLOBOCAN Estimates of Incidence and Mortality Worldwide for 36 Cancers in 185 Countries. CA Cancer J Clin. 2021;71(3):209-249.",
      "Huyghe JR, et al. Discovery of common and rare genetic risk variants for colorectal cancer. Nat Genet. 2019;51(1):76-87.",
      "Dekker E, et al. Colorectal cancer. Lancet. 2019;394(10207):1467-1480.",
      "Zheng R, et al. Polygenic risk scores in colorectal cancer risk stratification. Eur J Cancer. 2022;172:204-215.",
      "Lynch BM, et al. Physical activity and colorectal cancer risk. Ann Oncol. 2019;30(8):1219-1228.",
      "Bouvard V, et al. Carcinogenicity of consumption of red and processed meat. Lancet Oncol. 2015;16(16):1599-1600.",
      "Vasen HFA, et al. Lynch syndrome: clinical and genetic features. Nat Rev Dis Primers. 2021;7(1):60.",
      "US Preventive Services Task Force. Colorectal Cancer Screening: USPSTF Recommendation Statement. JAMA. 2021;325(19):1965-1977.",
      "Gupta S, et al. Recommendations for Follow-Up After Colonoscopy and Polypectomy. Gastroenterology. 2020;158(4):1131-1153.",
    ],
    studyLimitations: [
      "The presence of important environmental factors, as well as additional genetic factors not yet identified, can influence the phenotypic outcome of a given individual.",
      "PRS estimates are primarily derived from studies in individuals of European ancestry and may have reduced predictive accuracy in non-European populations.",
      "Rare high-penetrance variants (e.g., in APC, MLH1, MSH2) are not captured by PRS analysis and require dedicated germline genetic testing panels.",
      "The tellmeGen test is not diagnostic. Before making any decisions that may impact your health, you should consult your physician or a qualified medical geneticist.",
    ],
  },
  {
    id: "rheumatoid-arthritis",
    name: "Rheumatoid Arthritis",
    description:
      "Rheumatoid arthritis (RA) is a chronic, systemic autoimmune disease characterized by persistent inflammatory synovitis and progressive joint destruction. It affects approximately 0.5–1% of the global population, with women being 2–3 times more frequently affected than men. Peak onset occurs between ages 30 and 60, though RA can present at any age. Without early and effective treatment, RA leads to significant disability, reduced quality of life, and increased cardiovascular mortality.",
    riskLevel: "High",
    percentile: 94,
    riskLoci: 89,
    genes: [
      "HLA-DRB1", "HLA-DQB1", "HLA-DPB1", "PTPN22", "CTLA4", "STAT4", "IRF5",
      "TNFAIP3", "TRAF1", "BLK", "PADI4", "FCGR2A", "CD40", "IL2RA", "IL2RB",
      "ANKRD55", "IL6ST", "IL6R", "TNFRSF14", "AFF3", "SPRED2", "CCL21", "PTPRC",
      "RBPJ", "CDK6", "TAGAP", "PRKCQ", "KIF5A", "PXK", "MMEL1", "REL", "IKZF2",
      "NFKBIE",
    ],
    prsMethodology:
      "These results have been obtained by Polygenic Risk Score (PRS) analysis. From your genetic data obtained in the test, the potential number of variants that can be analyzed is increased to more than 13 million in order to increase the precision of the results, and therefore of the estimation of vulnerability by the technical/statistical imputation procedure. Based on published GWAS (Genome-Wide Association Studies) that assess the individual contribution to the risk of developing a certain condition of each biomarker, a final PRS value resulting from the set of variants for which you are a carrier is established.",
    causesIntro:
      "Rheumatoid arthritis is a multifactorial disease arising from the interplay of genetic susceptibility, environmental triggers, and immune dysregulation. The pathogenesis involves a loss of self-tolerance leading to the production of autoantibodies — particularly anti-citrullinated protein antibodies (ACPA) and rheumatoid factor (RF) — years before clinical disease onset. This pre-clinical autoimmune phase progresses to overt synovitis through activation of innate and adaptive immune pathways, with TNF-alpha, IL-6, and IL-17 driving chronic inflammation. The resulting pannus tissue invades and destroys cartilage and bone.",
    causesDetail: [
      "The strongest genetic risk factor is the HLA-DRB1 shared epitope, a conserved amino acid sequence in the peptide-binding groove of MHC class II molecules. Carriers of shared epitope alleles have a 2–5-fold increased risk of seropositive RA. The MHC region accounts for approximately 30–50% of the total genetic variance in RA susceptibility.",
      "Beyond HLA, over 100 non-HLA loci have been identified through large-scale GWAS and trans-ethnic meta-analyses. These loci predominantly map to genes involved in T-cell and B-cell signaling (PTPN22, CTLA4, CD40), cytokine pathways (IL6R, IL6ST, STAT4, IRF5), and NF-κB regulation (TNFAIP3, TRAF1, REL, NFKBIE).",
      "Family history confers a 3–5-fold increased risk in first-degree relatives of affected individuals, and concordance rates in monozygotic twins range from 12–15%, underscoring the substantial but incomplete genetic contribution.",
    ],
    nonGeneticRiskFactors: [
      "Sex and hormonal factors — female sex confers 2–3x higher risk; fluctuations in estrogen (postpartum, menopause) modulate disease onset and activity",
      "Cigarette smoking — the strongest modifiable risk factor; dose-dependent, especially in shared epitope carriers; promotes protein citrullination in lung tissue",
      "Periodontal disease — Porphyromonas gingivalis produces a bacterial peptidylarginine deiminase (PAD) that citrullinates host proteins, potentially triggering ACPA production",
      "Gut and lung mucosal dysbiosis — altered microbiome composition (e.g., enrichment of Prevotella copri) has been associated with early RA and pre-clinical autoimmunity",
      "Obesity (BMI ≥ 30) — adipose tissue produces pro-inflammatory cytokines (adipokines) that may amplify systemic inflammation and increase RA risk",
      "Silica dust and other occupational exposures — occupational inhalation of silica, textile dust, and certain solvents has been associated with increased RA incidence, particularly in men",
      "Infections (e.g., Epstein-Barr virus) — molecular mimicry between EBV antigens and self-proteins may contribute to loss of tolerance in genetically susceptible individuals",
      "Physical and psychological stress — chronic stress activates the hypothalamic-pituitary-adrenal axis and sympathetic nervous system, potentially modulating immune regulation",
      "Low socioeconomic status and physical inactivity — associated with delayed diagnosis, poorer treatment outcomes, and higher disease burden",
    ],
    symptomsIntro:
      "The clinical presentation of rheumatoid arthritis is heterogeneous but typically begins insidiously over weeks to months. Early recognition is critical, as the 'window of opportunity' for achieving remission or low disease activity is greatest within the first 3–6 months of symptom onset.",
    symptoms: [
      "Articular: Symmetrical polyarthritis of the small joints (metacarpophalangeal, proximal interphalangeal, metatarsophalangeal) — the hallmark presentation",
      "Articular: Prolonged morning stiffness lasting >60 minutes, improving with activity",
      "Articular: Joint swelling (synovitis) with warmth and tenderness, progressing to joint space narrowing and erosions",
      "Articular: Progressive joint deformities — ulnar deviation, swan-neck and boutonnière deformities, hammer toes",
      "Articular: Cervical spine involvement (atlantoaxial subluxation) in advanced disease",
      "Articular: Large joint involvement (wrists, knees, ankles, elbows, shoulders) — may occur early or as disease progresses",
      "Constitutional: Fatigue — often severe and debilitating, present in up to 80% of patients",
      "Constitutional: Low-grade fever and malaise during disease flares",
      "Constitutional: Unintentional weight loss during active disease",
      "Constitutional: Elevated acute-phase reactants (CRP, ESR) reflecting systemic inflammation",
      "Extra-articular: Rheumatoid nodules — firm subcutaneous nodules over pressure points (elbows, fingers, Achilles tendon), present in 20–30% of seropositive patients",
      "Extra-articular: Interstitial lung disease (ILD) — the most serious extra-articular manifestation; includes usual interstitial pneumonia (UIP) and nonspecific interstitial pneumonia (NSIP)",
      "Extra-articular: Accelerated cardiovascular disease — 1.5–2x increased risk of myocardial infarction and stroke due to chronic systemic inflammation",
      "Extra-articular: Secondary Sjögren's syndrome — keratoconjunctivitis sicca (dry eyes) and xerostomia (dry mouth)",
      "Extra-articular: Ocular inflammation — episcleritis, scleritis, peripheral ulcerative keratitis",
      "Extra-articular: Felty's syndrome (RA + splenomegaly + neutropenia) and rheumatoid vasculitis — rare but serious complications",
      "Extra-articular: Secondary osteoporosis — due to chronic inflammation, glucocorticoid use, and reduced mobility",
    ],
    symptomsNote:
      "No single symptom is pathognomonic for RA. Constitutional symptoms (fatigue, malaise) may precede articular involvement by weeks to months. The 2010 ACR/EULAR classification criteria incorporate joint distribution, serology (RF/ACPA), acute-phase reactants, and symptom duration to facilitate early classification.",
    preventionIntro:
      "There is no fully established primary prevention strategy for rheumatoid arthritis. However, accumulating evidence supports targeted risk reduction in genetically susceptible individuals and early intervention in pre-clinical disease stages.",
    prevention: [
      "Primary: Smoking cessation — the single most impactful modifiable intervention; reduces risk especially in shared epitope carriers",
      "Primary: Periodontal hygiene and treatment of periodontitis — may reduce ACPA generation by eliminating the P. gingivalis citrullination pathway",
      "Primary: Maintaining a healthy weight (BMI 18.5–25) — reduces adipokine-mediated pro-inflammatory signaling",
      "Primary: Mediterranean diet rich in omega-3 fatty acids, fruits, vegetables, and whole grains — associated with reduced inflammatory biomarkers",
      "Primary: Fish oil / omega-3 supplementation (≥3 g/day EPA+DHA) — may modestly reduce RA incidence and improve disease activity in established RA",
      "Primary: Minimize occupational exposure to silica dust and other inhalational triggers through workplace safety measures",
      "Primary: Adequate vitamin D levels — vitamin D deficiency has been associated with higher RA risk and disease activity; supplementation to maintain serum 25(OH)D ≥30 ng/mL is recommended",
      "Pre-clinical interception: Monitoring of at-risk individuals (ACPA-positive, first-degree relatives) with serial clinical and serological assessments",
      "Pre-clinical interception: Clinical trials of preventive DMARD therapy (e.g., hydroxychloroquine, abatacept) in ACPA-positive individuals at imminent risk are underway",
      "Secondary: Treat-to-target strategy — aiming for remission or low disease activity within 6 months of diagnosis using protocolized escalation",
      "Secondary: Early initiation of conventional DMARDs (methotrexate as anchor therapy) within the window of opportunity",
      "Secondary: Biologic and targeted synthetic DMARDs (TNF inhibitors, IL-6 receptor antagonists, JAK inhibitors, CTLA4-Ig, anti-CD20) for inadequate responders",
      "Secondary: Cardiovascular risk factor management — lipid screening, blood pressure control, smoking cessation, and consideration of statin therapy",
      "Secondary: Bone protection (calcium, vitamin D, bisphosphonates if indicated), regular weight-bearing exercise, and vaccination (influenza, pneumococcal, COVID-19, herpes zoster) prior to immunosuppressive therapy",
    ],
    technicalReport:
      "Rheumatoid arthritis has an estimated heritability of 40–65%, with the MHC region (particularly HLA-DRB1 shared epitope alleles) accounting for approximately 30–50% of genetic variance. The landmark trans-ethnic meta-analysis by Okada et al. (2014, Nature) combined data from 29,880 RA cases and 73,758 controls of European and East Asian ancestry, identifying 101 non-HLA risk loci. Subsequent studies, including Ishigaki et al. (2022), have expanded the known loci to over 120. The polygenic risk score for this report incorporates 89 independently validated loci with genome-wide significance (p < 5 × 10⁻⁸). Combined PRS models incorporating HLA typing, non-HLA variants, and serostatus (ACPA/RF) achieve AUC values of 0.73–0.78 for seropositive RA prediction. The PRS percentile reflects your cumulative genetic burden relative to a reference population of European ancestry.",
    bibliography: [
      "Smolen JS, Aletaha D, McInnes IB. Rheumatoid arthritis. Lancet. 2016;388(10055):2023-2038.",
      "Okada Y, Wu D, Trynka G, et al. Genetics of rheumatoid arthritis contributes to biology and drug discovery. Nature. 2014;506(7488):376-381.",
      "Ishigaki K, Sakaue S, Terao C, et al. Multi-ancestry genome-wide association analyses identify novel genetic mechanisms in rheumatoid arthritis. Nat Genet. 2022;54(11):1640-1651.",
      "Arnett FC, Edworthy SM, Bloch DA, et al. The American Rheumatism Association 1987 revised criteria for the classification of rheumatoid arthritis. Arthritis Rheum. 1988;31(3):315-324.",
      "Aletaha D, Neogi T, Silman AJ, et al. 2010 Rheumatoid arthritis classification criteria: an American College of Rheumatology/European League Against Rheumatism collaborative initiative. Arthritis Rheum. 2010;62(9):2569-2581.",
      "Smolen JS, Landewé RBM, Bergstra SA, et al. EULAR recommendations for the management of rheumatoid arthritis with synthetic and biological disease-modifying antirheumatic drugs: 2022 update. Ann Rheum Dis. 2023;82(1):3-18.",
      "Klareskog L, Stolt P, Lundberg K, et al. A new model for an etiology of rheumatoid arthritis: smoking may trigger HLA-DR (shared epitope)-restricted immune reactions to autoantigens modified by citrullination. Arthritis Rheum. 2006;54(1):38-46.",
      "Deane KD, Demoruelle MK, Kelmenson LB, et al. Genetic and environmental risk factors for rheumatoid arthritis. Best Pract Res Clin Rheumatol. 2017;31(1):3-18.",
      "van der Woude D, van der Helm-van Mil AHM. Update on the epidemiology, risk factors, and disease outcomes of rheumatoid arthritis. Best Pract Res Clin Rheumatol. 2018;32(2):174-187.",
      "Gravallese EM, Firestein GS. Rheumatoid arthritis — common origins, divergent mechanisms. N Engl J Med. 2023;388(6):529-542.",
    ],
    studyLimitations: [
      "The presence of important environmental factors (smoking, infections, hormonal changes), as well as additional genetic factors not yet identified, can influence the phenotypic outcome of a given individual.",
      "PRS estimates are primarily derived from studies in individuals of European and East Asian ancestry and may have reduced predictive accuracy in other populations, including African, Hispanic/Latino, and South Asian ancestry groups.",
      "Rare high-penetrance variants and structural variants are not captured by PRS analysis and require dedicated genetic testing panels.",
      "The tellmeGen test is not diagnostic. Before making any decisions that may impact your health, you should consult your physician or a qualified medical geneticist.",
    ],
  },
  {
    id: "type-2-diabetes",
    name: "Type 2 Diabetes",
    description: "A chronic metabolic condition characterized by insulin resistance and high blood sugar levels.",
    riskLevel: "Medium",
    percentile: 65.2,
    riskLoci: 0,
    genes: [],
    prsMethodology: "",
    causesIntro: "",
    causesDetail: [],
    nonGeneticRiskFactors: [],
    symptomsIntro: "",
    symptoms: [],
    symptomsNote: "",
    preventionIntro: "",
    prevention: [],
    technicalReport: "",
    bibliography: [],
    studyLimitations: [],
    comingSoon: true,
  },
  {
    id: "alzheimers-disease",
    name: "Alzheimer's Disease",
    description: "A progressive neurodegenerative disorder that causes memory loss and cognitive decline.",
    riskLevel: "Low",
    percentile: 22.8,
    riskLoci: 0,
    genes: [],
    prsMethodology: "",
    causesIntro: "",
    causesDetail: [],
    nonGeneticRiskFactors: [],
    symptomsIntro: "",
    symptoms: [],
    symptomsNote: "",
    preventionIntro: "",
    prevention: [],
    technicalReport: "",
    bibliography: [],
    studyLimitations: [],
    comingSoon: true,
  },
  {
    id: "coronary-artery-disease",
    name: "Coronary Artery Disease",
    description: "A condition where the major blood vessels supplying the heart become damaged or diseased.",
    riskLevel: "Medium",
    percentile: 74.1,
    riskLoci: 0,
    genes: [],
    prsMethodology: "",
    causesIntro: "",
    causesDetail: [],
    nonGeneticRiskFactors: [],
    symptomsIntro: "",
    symptoms: [],
    symptomsNote: "",
    preventionIntro: "",
    prevention: [],
    technicalReport: "",
    bibliography: [],
    studyLimitations: [],
    comingSoon: true,
  },
];
