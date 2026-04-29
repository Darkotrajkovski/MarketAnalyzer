---
name: "Market Dependency Analysis"
description: "This skill equips agents with the domain knowledge, sector-specific patterns, legal catalyst taxonomy, biotech pipeline terminology, and research source guides needed to perform investment-grade supply chain and demand chain dependency mapping for any publicly traded or private company."
---

# Market Dependency Analysis Skill

## Purpose

Load this skill when performing any part of the market dependency analysis workflow — company profiling, upstream/downstream mapping, legal catalyst scanning, stock identification, or insight synthesis. It provides:

1. Non-obvious dependency pattern library (by GICS sector)
2. Legal catalyst classification and impact assessment guide
3. Biotech/pharma clinical pipeline reference
4. Supply concentration assessment framework
5. Conviction scoring cheat sheet
6. Global exchange and ticker reference
7. Authoritative research sources by data type
8. Common stacked signal archetypes

---

## 1. Non-Obvious Dependency Patterns by Sector

These are tier 2-3 supply chain signals that most analysts never connect back to the subject company. Use these as mandatory probe points when mapping upstream dependencies.

### Information Technology (Cloud, AI, Software)

| Company Activity | Tier 2 Non-Obvious Input | Tier 3 Non-Obvious Input |
|-----------------|--------------------------|--------------------------|
| Hyperscale data center construction | Grain-oriented electrical steel (transformer cores) | Nippon Steel, Cleveland-Cliffs |
| Data center power infrastructure | SF6 gas (switchgear insulation) | Linde, Solvay |
| AI chip procurement (NVIDIA/AMD) | ASML EUV lithography machines | Carl Zeiss (optics inside EUV — not publicly traded separately) |
| AI chip procurement | TSMC advanced node capacity | Ultra-pure semiconductor chemicals (Entegris, JSR, Shin-Etsu) |
| Data center cooling (liquid cooling) | Specialty refrigerants (HFO blends) | Honeywell, Chemours |
| Data center power consumption | Grid interconnection capacity | Quanta Services, MYR Group, Mastec |
| Semiconductor fab operations | Neon gas (excimer lasers) | Air Liquide, Linde (neon from air separation) |
| Server rack manufacturing | Copper (power and data cables) | Freeport-McMoRan, Southern Copper |
| Fiber optic networking | Specialty optical glass (preform) | Corning (dominant), Shin-Etsu |

### Consumer Discretionary (Automotive, EV)

| Company Activity | Tier 2 Non-Obvious Input | Tier 3 Non-Obvious Input |
|-----------------|--------------------------|--------------------------|
| EV battery production | Cobalt (NMC cathode chemistry) | Glencore, Umicore |
| EV battery production | Lithium carbonate/hydroxide | Albemarle, SQM, Pilbara Minerals |
| EV battery production | Battery separator film | Asahi Kasei, Celgard/Polypore (now Celanese) |
| EV battery production | Electrolyte solvents | Mitsubishi Chemical, BASF |
| EV manufacturing | Neodymium-iron-boron magnets (motors) | MP Materials, Lynas Rare Earths |
| Internal combustion engine production | Palladium (catalytic converters) | Sibanye-Stillwater, Norilsk Nickel (GMKN.ME) |
| Vehicle stamping and body | High-strength steel (AHSS/UHSS) | ArcelorMittal, Nucor |
| Paint and coatings | Titanium dioxide (white pigment) | Chemours, Tronox |

### Industrials (Aerospace, Defense, Construction Equipment)

| Company Activity | Tier 2 Non-Obvious Input | Tier 3 Non-Obvious Input |
|-----------------|--------------------------|--------------------------|
| Rocket manufacturing | Helium (propellant purging, pressurization) | Linde, Air Products (only 3-4 global sources) |
| Rocket manufacturing | Liquid oxygen production | Air Products, Air Liquide |
| Rocket/aircraft composites | Carbon fiber | Toray (3815.T), Hexcel, Solvay |
| Jet engine manufacturing | Nickel superalloys (turbine blades) | Special Metals (now Precision Castparts/BRK), ATI Inc. |
| Jet engine manufacturing | Rhenium (single-crystal turbine blades) | Only produced as by-product in copper/molybdenum smelting — extremely limited |
| Defense electronics | Gallium arsenide (GaAs) semiconductors | Defense-grade compound semiconductor suppliers |
| Submarine/ship construction | High-strength titanium plate | ATI Inc., VSMPO-AVISMA (Russian — strategic risk) |

### Materials (Mining, Chemicals)

| Company Activity | Tier 2 Non-Obvious Input | Tier 3 Non-Obvious Input |
|-----------------|--------------------------|--------------------------|
| Open-pit copper mining | Sulfuric acid (heap leach extraction) | Chemical distributors |
| Underground mining | Diesel (ventilation + equipment) | Oil majors, fuel distributors |
| Semiconductor chemical manufacturing | High-purity quartz (for quartz crucibles) | Unimin/Sibelco (private) — near-monopoly |
| Steel production | Metallurgical coal (coking coal) | BHP, Glencore, Teck Resources |
| Aluminum smelting | Bauxite → alumina → aluminum | Rio Tinto (bauxite/alumina dominance), Norsk Hydro |

### Health Care (Biotech, Pharma, Med Devices)

| Company Activity | Tier 2 Non-Obvious Input | Tier 3 Non-Obvious Input |
|-----------------|--------------------------|--------------------------|
| Drug manufacturing (biologics) | Single-use bioreactor bags | Thermo Fisher, Cytiva (Danaher) |
| Drug manufacturing (small molecule) | API synthesis (contract manufacturing) | Lonza, Catalent, Samsung Biologics |
| Clinical trials | Contract Research Organizations (CROs) | IQVIA, PPD/Thermo, Syneos |
| MRI machine manufacturing | Liquid helium (superconducting magnet cooling) | Linde, Air Products — critical; supply constraints |
| Gene therapy manufacturing | Viral vector production (AAV) | Lonza, Thermo Fisher |
| Diagnostic imaging agents | Lutetium-177 and actinium-225 (radiopharmaceuticals) | ITG/BWXT, NorthStar Medical |

### Energy (Oil & Gas, Renewables)

| Company Activity | Tier 2 Non-Obvious Input | Tier 3 Non-Obvious Input |
|-----------------|--------------------------|--------------------------|
| Wind turbine manufacturing | Rare earth magnets (permanent magnet generators) | MP Materials, Lynas |
| Solar panel manufacturing | Polysilicon | Daqo New Energy, GCL Silicon |
| Solar panel manufacturing | Silver paste (cell contacts) | Heraeus (private), Johnson Matthey |
| Offshore drilling | Subsea umbilicals and connectors | TechnipFMC, Oceaneering |
| LNG liquefaction | Brazed aluminum heat exchangers | Chart Industries |
| Hydraulic fracturing | Frac sand (high-purity silica) | U.S. Silica, Hi-Crush |

---

## 2. Legal Catalyst Classification Guide

### Case Type → Typical Timeline → Investment Impact

| Case Type | Typical Duration | Most Common Impact | Notes |
|-----------|-----------------|-------------------|-------|
| Antitrust DOJ/FTC investigation (civil) | 2-5 years | Negative (fines, behavioral) or Neutral (cleared) | Settlements often reached; forced divestitures are rare but highest-impact |
| Antitrust merger review | 6-18 months | Binary — cleared or blocked | Blocked mergers = stock drops for acquirer (lost synergies + breakup fee) |
| Securities class action (investor fraud) | 3-7 years | Usually negative but rarely existential | Most settle for 2-10% of alleged damages; D&O insurance covers most |
| Patent assertion (company as plaintiff) | 2-4 years | Positive if strong patent | Royalties, licensing, competitor product injunction |
| Patent defense (company as defendant) | 2-4 years | Negative if weak position | Royalty payments, product redesign, injunction |
| FDA warning letter | 6-18 months to resolve | Negative (production halt risk) | Can freeze manufacturing facility revenue; supply disruption |
| FDA consent decree | 2-5 years | Significantly negative | Limits production capacity; ongoing compliance costs |
| DOJ criminal prosecution | 2-4 years | Strongly negative | Rare for public companies; existential for some |
| Environmental enforcement (EPA) | 1-5 years | Negative (cleanup costs) | Quantifiable exposure; rarely existential for large companies |
| FCPA (bribery) investigation | 2-4 years | Negative | Fines typically 0.5-3% of relevant revenue; management turnover |
| EU Competition Commission (EC) | 3-7 years | Negative (fines up to 10% of global revenue) | EC fines are larger than US equivalents; behavioral remedies common |
| Employment discrimination (EEOC) | 1-3 years | Usually LOW magnitude | Settlements rarely material for large companies |
| False Claims Act (qui tam) | 3-8 years | High variance | Healthcare/defense government contractors face treble damages exposure |

### Key Dates to Track for Each Case

Always identify and include these dates when scanning legal cases:
- **Filing date** — when the case was initiated
- **Key procedural dates** — discovery cutoff, summary judgment motions
- **Trial date** — the most important near-term catalyst
- **Appeal deadline** — if a judgment was entered
- **Consent decree review dates** — periodic compliance reviews
- **Settlement deadline** — mediation or negotiated settlement deadlines
- **Regulatory decision deadline** — merger review deadlines (CFIUS, FTC HSR)

---

## 3. Biotech / Pharma Clinical Pipeline Reference

### FDA Drug Development Stages

```
Preclinical
    ↓
Phase 1 (Safety)        — 20-80 patients, healthy volunteers or patients
    ↓                   — Determines safe dose, pharmacokinetics
Phase 2 (Efficacy signal) — 100-300 patients, target population
    ↓                   — Determines whether drug works; dose finding
Phase 3 (Pivotal)       — 300-3,000+ patients, randomized controlled
    ↓                   — Proves efficacy and safety for label
NDA / BLA Submission    — Full regulatory dossier to FDA
    ↓
FDA Review              — Standard: 12 months | Priority: 6 months | Breakthrough: faster
    ↓
AdCom (optional)        — Advisory committee vote; not binding but highly predictive
    ↓
PDUFA Date              — FDA must act by this date (approve, reject CRL, or delay)
    ↓
Approval / CRL          — Market authorization or Complete Response Letter (rejection with path forward)
    ↓
Phase 4 / Post-Marketing — Ongoing safety surveillance; label expansion studies
```

### Key Regulatory Designations and Their Meaning

| Designation | Meaning | Investment Significance |
|-------------|---------|------------------------|
| Breakthrough Therapy | Strong early evidence of superiority; FDA provides intensive guidance | Major positive signal — faster path, higher approval probability |
| Fast Track | Serious condition; unmet need | Moderate positive — rolling review; more FDA interaction |
| Priority Review | Serious condition, potential advance | Faster 6-month review instead of standard 12 |
| Accelerated Approval | Based on surrogate endpoint (e.g., tumor shrinkage vs. survival) | Positive but requires confirmatory trial; can be withdrawn |
| Orphan Drug | Rare disease (<200,000 patients in US) | Tax credits, 7-year market exclusivity, fee waivers |
| REMS | Risk Evaluation and Mitigation Strategy required | Drug approved but with restrictions; limits addressable market |
| Complete Response Letter (CRL) | FDA rejected NDA/BLA; provided path forward | Strongly negative — delays revenue by 1-3 years; may require new trial |

### PDUFA Date Mechanics

A PDUFA date is set when the FDA accepts a New Drug Application (NDA) or Biologics License Application (BLA) for review. It is the date by which the FDA must issue a decision.

**Investment playbook around PDUFA dates:**
- 3-6 months before: AdCom meeting (if scheduled) is the biggest near-term catalyst
- AdCom positive vote (≥60% in favor) → strong signal of approval; stock typically moves +10-30%
- AdCom negative vote → stock typically drops 30-60%; approval still possible but rare against AdCom
- 2-4 weeks before PDUFA: FDA can request a 3-month extension (rare; slightly negative signal)
- On PDUFA date: FDA approves → +10-50% depending on how much was priced in; CRL → -30-70%

### Phase 3 Trial Readout Mechanics

Primary endpoint readouts from Phase 3 trials are the most volatile binary events in equity markets.

**How to assess probability of success:**
- Phase 2 results: strong statistically significant data → ~50-65% Phase 3 success probability
- Phase 2 results: trend without statistical significance → ~20-35% Phase 3 success probability
- Disease area: oncology has historically lower success rates (~40%) vs. rare diseases (~70%)
- Endpoint type: overall survival (hard endpoint) → harder to achieve; progression-free survival → more achievable
- Competitor data: if a similar drug in same class succeeded, probability increases significantly

---

## 4. Supply Concentration Assessment Framework

Use this framework when assigning `supplyConcentration` to upstream dependency nodes.

| Level | Criteria | Examples |
|-------|----------|---------|
| `monopoly` | One company or country controls >90% of supply | ASML (EUV machines), URENCO/Cameco (enriched uranium), Showa Denko (MOCVD precursors) |
| `extreme` | 2-3 companies control >80% of supply | Quartz crucible purity sand (Unimin + 1-2 others), Neon gas post-Ukraine crisis |
| `very high` | 3-5 companies control >75% of supply | GOES electrical steel, helium (BLM + Qatar + Gazprom), ASML high-NA EUV |
| `high` | 5-8 companies control ~70% of supply | Industrial gases (Linde/Air Products/Air Liquide/Nippon Sanso), Lithium mining |
| `moderate` | 8-15 companies; no single dominant player; switching possible | Copper mining, construction equipment, logistics |
| `low` | Highly fragmented; commodity-grade; easy substitution | Cement, aggregate, standard steel, diesel fuel |

---

## 5. Conviction Scoring Quick Reference

### 4-Factor Model Summary

| Factor | Weight | HIGH Score Criteria |
|--------|--------|---------------------|
| Revenue Exposure | 35% | >50% of stock revenue from this dependency |
| Market Structure | 30% | Monopoly or duopoly |
| Substitutability | 20% | No substitute; mission-critical input |
| Signal Novelty | 15% | Tier 3, non-obvious rating |

### Composite → Conviction Level

| Score | Level | Typical Profile |
|-------|-------|----------------|
| 8.5–10 | HIGH | Near-monopoly on non-obvious Tier 3 input; pure-play |
| 7.5–8.4 | HIGH | Strong oligopoly position on Tier 2-3 input |
| 6.5–7.4 | MEDIUM | Good position in moderate-concentration market |
| 5.0–6.4 | MEDIUM | Broad exposure but not pure-play; some substitutability |
| 3.5–4.9 | LOW | Diversified company; small % revenue from dependency |
| <3.5 | LOW | ETF exposure only; no compelling individual stock angle |

### Legal Adjustment Rules

| Trigger | Adjustment |
|---------|-----------|
| HIGH-magnitude `strongly_negative` catalyst, trial within 3 months | Downgrade 1 level; add warning note |
| HIGH-magnitude `strongly_negative` catalyst, trial 3-12 months out | Add risk note; do not downgrade |
| HIGH-magnitude `strongly_positive` catalyst imminent | Upgrade 1 level; add catalyst note |
| Biotech Phase 3 readout or PDUFA within 12 months | Set `binaryEventRisk: true`; note date |
| Antitrust forced divestiture risk to core business | Downgrade 1 level; note scenario |

---

## 6. Global Exchange Reference

| Exchange | Code | Country | Notable Sectors |
|----------|------|---------|-----------------|
| New York Stock Exchange | NYSE | US | Energy, Industrials, Financials, Materials |
| NASDAQ | NASDAQ | US | Technology, Biotech, Consumer |
| London Stock Exchange | LSE | UK | Mining (BHP, Rio, Glencore), Oil (Shell, BP), Pharma (AZ, GSK) |
| Toronto Stock Exchange | TSX | Canada | Mining, Oil sands, Uranium, Potash |
| Australian Securities Exchange | ASX | Australia | Iron ore, Lithium, LNG, Rare earths |
| Hong Kong Stock Exchange | HKEX | HK/China | Chinese tech, Chinese industrials |
| Tokyo Stock Exchange | TSE | Japan | Chemicals, Specialty materials, Auto parts, Semiconductor materials |
| Euronext Paris | EPA | France | Industrial gases (Air Liquide), Luxury, Energy (TotalEnergies) |
| Euronext Amsterdam | AMS | Netherlands | ASML, Shell (dual listed) |
| Swiss Exchange | SWX | Switzerland | ABB (power/automation), Sika (construction chemicals) |
| Korea Stock Exchange | KSE | South Korea | Samsung, SK Hynix, POSCO (specialty steel), Hanwha |
| National Stock Exchange | NSE | India | IT services (Infosys, TCS, Wipro), Pharma (Sun Pharma) |
| Oslo Stock Exchange | OSE | Norway | Offshore energy, Salmon farming, Shipping |
| Stockholm Stock Exchange | STO | Sweden | Volvo, Atlas Copco, Ericsson, Sandvik |
| Frankfurt Stock Exchange | FRA/XETRA | Germany | Siemens Energy, Thyssenkrupp, BASF, SAP |

### Ticker Format Conventions

| Security Type | Format | Example |
|--------------|--------|---------|
| US stock | Ticker only | `NVDA`, `CAT`, `LIN` |
| US ADR (foreign company) | US ticker + "(ADR)" note | `TSM` (TSMC ADR on NYSE) |
| Tokyo SE | Ticker.T | `4063.T` (Shin-Etsu), `6301.T` (Komatsu) |
| LSE | Ticker.L | `GLEN.L` (Glencore), `RIO.L` (Rio Tinto) |
| ASX | Ticker.AX | `LYC.AX` (Lynas), `PLS.AX` (Pilbara) |
| TSX | Ticker.TO | `ABX.TO` (Barrick Gold) |
| Euronext Paris | Ticker.PA | `AI.PA` (Air Liquide), `SU.PA` (Schneider) |
| Swiss Exchange | Ticker.SW | `ABBN.SW` (ABB), `ROG.SW` (Roche) |
| Korea SE | 6-digit number | `005930` (Samsung), `005490` (POSCO) |
| Frankfurt | Ticker.DE or Ticker.F | `ENR.DE` (Siemens Energy) |

---

## 7. Authoritative Research Sources by Data Type

### Company Fundamentals and Financials
| Data Needed | Primary Source | URL Pattern |
|-------------|----------------|-------------|
| Annual reports (10-K) for US public companies | SEC EDGAR | `sec.gov/cgi-bin/browse-edgar?company={name}&type=10-K` |
| Investor relations page | Company website | `{company}.com/investor-relations` |
| Revenue segments | 10-K Item 7 (MD&A) or Item 8 | Via EDGAR |
| Key suppliers (disclosed) | 10-K Item 1A (Risk Factors) | Via EDGAR |
| Private company profiles | Crunchbase | `crunchbase.com/organization/{slug}` |
| Private company Wikipedia | Wikipedia | `en.wikipedia.org/wiki/{Company_Name}` |

### Legal and Regulatory
| Data Needed | Primary Source | URL Pattern |
|-------------|----------------|-------------|
| US federal court cases | CourtListener | `courtlistener.com/?q={company}` |
| SEC enforcement actions | SEC.gov | `sec.gov/litigation/litreleases.htm` |
| SEC 8-K filings (new litigation) | SEC EDGAR | Search 8-K filings for company CIK |
| FTC enforcement cases | FTC.gov | `ftc.gov/enforcement/cases-proceedings` |
| DOJ antitrust cases | DOJ.gov | `justice.gov/atr/recent-cases` |
| EU Competition cases | EC | `competition-cases.ec.europa.eu/cases` |
| USPTO PTAB (IPR proceedings) | USPTO | `ptab.uspto.gov` |
| Patent cases | CourtListener | `courtlistener.com/?q={company}+patent` |
| Securities class actions | Stanford Law | `securities.stanford.edu` |
| SAM.gov exclusions (debarment) | SAM.gov | `sam.gov/search/?keywords={company}` |
| FDA warning letters | FDA.gov | `fda.gov/inspections-compliance.../warning-letters` |
| FDA consent decrees | FDA.gov | `fda.gov/...consent-decrees-permanent-injunctions` |

### Biotech/Pharma Pipeline
| Data Needed | Primary Source | URL Pattern |
|-------------|----------------|-------------|
| Active clinical trials | ClinicalTrials.gov | `clinicaltrials.gov/search?query={company}` |
| Drug approval database | FDA Drugs@FDA | `accessdata.fda.gov/scripts/cder/daf/` |
| PDUFA dates (upcoming) | Company press releases + BioPharma Catalyst | Search `{company} PDUFA 2024 2025` |
| Approved drugs | FDA Orange Book | `fda.gov/drugs/drug-approvals-and-databases` |

### Supply Chain and Industry Research
| Data Needed | Primary Source | URL |
|-------------|----------------|-----|
| ESG/sustainability reports | Company website | `{company}.com/sustainability` |
| Supplier responsibility reports | Company website | Search `{company} supplier code of conduct` |
| Market share data | Industry reports (public summaries) | Search `{sector} market share global` |
| Commodity supply chains | Wikipedia production articles | `en.wikipedia.org/wiki/{commodity}` |
| Rare gas supply chains | USGS Mineral Commodity Summaries | `usgs.gov/centers/national-minerals-information-center` |
| Industrial gas market | Company investor presentations | Air Liquide, Linde, Air Products annual reports |

---

## 8. Common Stacked Signal Archetypes

These are well-established multi-node dependency clusters where a single company appears in 3+ dependency nodes. When you identify one of these, immediately flag it as a stacked signal.

### Archetype 1: Industrial Gas Stacking (Linde / Air Products / Air Liquide)
Appears when subject company operates in: semiconductor fabs, rocket manufacturing, MRI/medical equipment, steel production, data centers (SF6), or any cryogenic application.
- Node 1: Process gases (nitrogen, argon, oxygen)
- Node 2: Specialty gases (helium, neon, SF6, hydrogen)
- Node 3: Ultra-pure gas delivery systems

### Archetype 2: Rare Earth / Magnet Stacking (MP Materials / Lynas)
Appears when subject company manufactures: EVs, wind turbines, robotics, defense electronics, or hard disk drives.
- Node 1: Permanent magnets (NdFeB)
- Node 2: Neodymium and dysprosium mining
- Node 3: Rare earth separation and processing

### Archetype 3: Semiconductor Capital Equipment Stacking (ASML / Lam Research / Applied Materials / KLA)
Appears when subject company is a chip manufacturer or relies heavily on chip manufacturers.
- Node 1: Lithography (ASML)
- Node 2: Etch and deposition (Lam Research, Applied Materials)
- Node 3: Process control and metrology (KLA Corporation)

### Archetype 4: Grid Infrastructure Stacking (Eaton / Quanta Services / Vertiv)
Appears when subject company is a hyperscale data center operator, EV charging network, or large-scale manufacturer.
- Node 1: Power management and switchgear (Eaton, Schneider)
- Node 2: Transformer supply (Eaton, ABB, Siemens Energy)
- Node 3: Grid construction services (Quanta Services, Mastec)

### Archetype 5: Drug CDMO Stacking (Lonza / Thermo Fisher / Samsung Biologics)
Appears when subject company is a biotech or pharma company without its own manufacturing.
- Node 1: API manufacturing (Lonza, Catalent)
- Node 2: Fill-finish and sterile manufacturing (Thermo Fisher)
- Node 3: Clinical trial supply and CRO (IQVIA, Syneos)

---

## Workflow Checklist

When using this skill, verify the following before completing any analysis:

### Company Profiler checklist:
- [ ] 10-K Item 1 (Business) read for revenue segments
- [ ] 10-K Item 1A (Risk Factors) read for supply chain and legal risks
- [ ] Revenue segment percentages found (not estimated)
- [ ] At least 2 sources cross-referenced for key figures

### Upstream Mapper checklist:
- [ ] All 10 mandatory probe categories investigated
- [ ] At least 3 non-obvious Tier 3 nodes identified for tech/industrial companies
- [ ] Industrial gases investigated for semiconductor, aerospace, and medical companies
- [ ] ESG/sustainability report checked for disclosed supplier data
- [ ] `obviousnessRating` assigned honestly (not everything is `obvious`)

### Legal Catalyst Scanner checklist:
- [ ] 10-K Item 3 (Legal Proceedings) read for public companies
- [ ] FTC and DOJ databases searched
- [ ] SEC enforcement actions searched
- [ ] CourtListener searched for federal cases
- [ ] For biotech: ClinicalTrials.gov searched; PDUFA dates researched
- [ ] All found cases classified with `potentialImpact` and `catalystTiming`

### Stock Identifier checklist:
- [ ] All dependency nodes processed (not just the most obvious)
- [ ] International exchanges checked (TSE, LSE, ASX, EPA)
- [ ] Stacked signal archetypes checked against identified stocks
- [ ] Legal adjustment applied where relevant
- [ ] Biotech picks flagged `binaryEventRisk: true` where applicable
- [ ] ETFs identified for fragmented sectors

### Insight Synthesizer checklist:
- [ ] Non-obvious signals section prioritizes Tier 2-3 nodes
- [ ] Legal & Regulatory Catalysts section populated (or explicitly stated as empty)
- [ ] Biotech pipeline section included if Health Care company
- [ ] Upcoming Catalyst Calendar built from legal + biotech dates
- [ ] Investment theses mention specific dependency chains (not generic)
- [ ] Both `.md` and `.json` files written and verified with `ls`
