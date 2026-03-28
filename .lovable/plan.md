

## Add Rheumatoid Arthritis to Disease Registry

### Overview
Add the full Rheumatoid Arthritis report data (parsed from the uploaded PDF) to `src/data/diseases.ts`. The existing detail page layout handles everything automatically.

### Changes

**`src/data/diseases.ts`** — Add new entry before the placeholder diseases:

- **id**: `rheumatoid-arthritis`
- **name**: Rheumatoid Arthritis
- **riskLevel**: High
- **percentile**: 94
- **riskLoci**: 89
- **genes** (33 total): HLA-DRB1, HLA-DQB1, HLA-DPB1, PTPN22, CTLA4, STAT4, IRF5, TNFAIP3, TRAF1, BLK, PADI4, FCGR2A, CD40, IL2RA, IL2RB, ANKRD55, IL6ST, IL6R, TNFRSF14, AFF3, SPRED2, CCL21, PTPRC, RBPJ, CDK6, TAGAP, PRKCQ, KIF5A, PXK, MMEL1, REL, IKZF2, NFKBIE
- **description**: Chronic systemic autoimmune disease, ~0.5–1% prevalence, women 2–3x more affected
- **causesIntro**: Multifactorial — loss of self-tolerance, ACPA/RF autoantibodies, TNF-alpha/IL-6 cascade, pannus formation
- **causesDetail**: HLA-DRB1 shared epitope (2–5x risk), 100+ non-HLA loci, family history (3–5x risk in first-degree relatives)
- **nonGeneticRiskFactors** (9 items): Sex/hormonal factors, cigarette smoking, periodontal disease, gut/lung dysbiosis, obesity, silica/occupational exposure, infections/EBV, physical/psychological stress, low SES/inactivity
- **symptomsIntro**: Insidious onset over weeks to months, variable presentation
- **symptoms** (17 items): Articular (symmetrical small joint arthritis, morning stiffness >60min, joint swelling, deformities, cervical spine, large joints), Constitutional (fatigue, fever, weight loss, elevated CRP/ESR), Extra-articular (rheumatoid nodules, ILD, CV disease, Sjogren's, scleritis, Felty's, vasculitis, osteoporosis)
- **symptomsNote**: No single symptom is pathognomonic; constitutional symptoms may precede joint involvement
- **preventionIntro**: No fully established primary prevention, but targeted risk reduction supported
- **prevention** (14 items): Primary (smoking cessation, periodontal hygiene, healthy weight, Mediterranean diet, omega-3, minimize silica, vitamin D), Pre-clinical interception (ACPA monitoring, clinical trials), Secondary (treat-to-target, early DMARD/MTX, biologics, CV risk management, bone protection, exercise, vaccination)
- **technicalReport**: Heritability ~40–65%, MHC region accounts for 30–50% genetic variance, Okada et al. 2014 (29,880 cases/73,758 controls), 101+ non-HLA loci, PRS AUC 0.73–0.78 with serostatus
- **bibliography**: 10 references (Smolen 2018, Okada 2014, Ishigaki 2022, Arnett 1988, Aletaha 2010, Smolen 2023, Klareskog 2006, Deane 2017, van der Woude 2018, Gravallese 2023)
- **studyLimitations**: Environmental factors, European/East Asian ancestry bias, rare variants not captured, not diagnostic disclaimer

### No other file changes needed
The existing routing and `DiseaseDetailPage.tsx` layout handle new entries automatically.

